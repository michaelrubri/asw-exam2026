import { Router } from 'express'
import type { Types } from 'mongoose'
import { requireAdmin, requireAuth, type AuthenticatedRequest } from '../middleware/auth.js'
import { Booking, bookingStatuses, type BookingDocument } from '../models/Booking.js'
import { Service } from '../models/Service.js'
import { emitToUser } from '../socket.js'
import { getAvailabilityForDate, isValidDate, timeToMinutes } from '../utils/availability.js'

const router = Router()
const blockingStatuses = ['pending', 'confirmed'] as const

type DetailedCustomer = {
    _id?: { toString(): string }
    name?: unknown
    email?: unknown
}

const getDetailedCustomer = (value: unknown) => {
    if (value && typeof value === 'object' && '_id' in value) {
        const customer = value as DetailedCustomer

        if (customer._id) {
            return {
                id: customer._id.toString(),
                name: typeof customer.name === 'string' ? customer.name : null,
                email: typeof customer.email === 'string' ? customer.email : null
            }
        }
    }

    return {
        id: String(value),
        name: null,
        email: null
    }
}

const mapBookingForClientResponse = (booking: BookingDocument) => ({
    id: booking._id.toString(),
    customer: getDetailedCustomer(booking.user),
    service: booking.service.toString(),
    startAt: booking.startAt.toISOString(),
    endAt: booking.endAt.toISOString(),
    status: booking.status,
    note: booking.note ?? null,
    createdAt: booking.createdAt.toISOString(),
    updatedAt: booking.updatedAt.toISOString()
})

const hasOverlappingBooking = async ({
    serviceId,
    startAt,
    endAt,
    excludeBookingId
}: {
    serviceId: Types.ObjectId
    startAt: Date
    endAt: Date
    excludeBookingId?: string
}): Promise<boolean> => {
    const existingBooking = await Booking.exists({
        ...(excludeBookingId ? { _id: { $ne: excludeBookingId } } : {}),
        service: serviceId,
        status: { $in: blockingStatuses },
        startAt: { $lt: endAt },
        endAt: { $gt: startAt }
    })

    return existingBooking !== null
}

router.post('/', requireAuth, async (req: AuthenticatedRequest, res, next) => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Utente non autenticato' })
            return
        }

        const { serviceSlug, date, startTime, note = null } = req.body as {
            serviceSlug?: string
            date?: string
            startTime?: string
            note?: string | null
        }

        if (!serviceSlug) {
            res.status(400).json({ message: 'Parametro serviceSlug obbligatorio' })
            return
        }

        if (!date || !isValidDate(date)) {
            res.status(400).json({ message: 'Parametro date obbligatorio e in formato YYYY-MM-DD' })
            return
        }

        if (!startTime) {
            res.status(400).json({ message: 'Parametro startTime obbligatorio' })
            return
        }

        try {
            timeToMinutes(startTime)
        } catch {
            res.status(400).json({ message: 'Parametro startTime deve essere in formato hh:mm' })
            return
        }

        if (note !== null && (typeof note !== 'string' || note.length > 600)) {
            res.status(400).json({ message: 'Parametro note non può superare i 600 caratteri' })
            return
        }

        const service = await Service.findOne({
            slug: serviceSlug,
            active: true
        })

        if (!service) {
            res.status(404).json({ message: 'Servizio non trovato' })
            return
        }

        const availability = await getAvailabilityForDate({
            date,
            serviceId: service._id,
            durationInMinutes: service.durationInMinutes
        })

        const selectedSlot = availability.slots.find((slot) => slot.startTime === startTime)

        if (!selectedSlot) {
            res.status(409).json({ message: 'Lo slot selezionato non è disponibile' })
            return
        }

        const startAt = new Date(selectedSlot.startAt)
        const endAt = new Date(selectedSlot.endAt)
        const isAlreadyBooked = await hasOverlappingBooking({
            serviceId: service._id,
            startAt,
            endAt
        })

        if (isAlreadyBooked) {
            res.status(409).json({ message: 'Lo slot selezionato è occupato' })
            return
        }

        const booking = await Booking.create({
            user: req.user.id,
            service: service._id,
            startAt,
            endAt,
            status: 'pending',
            note: note?.trim() || null
        })

        res.status(200).json({ booking: mapBookingForClientResponse(booking) })
    } catch (error) {
        next(error)
    }
})

router.get('/myreservations', requireAuth, async (req: AuthenticatedRequest, res, next) => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Utente non autenticato' })
            return
        }

        const bookings = await Booking.find({ user: req.user.id })

        res.json({ bookings: bookings.map(mapBookingForClientResponse) })
    } catch (error) {
        next(error)
    }
})

router.get('/', requireAuth, requireAdmin, async (_req, res, next) => {
    try {
        const bookings = await Booking.find().populate('user', 'name email')

        res.json({ bookings: bookings.map(mapBookingForClientResponse) })
    } catch (error) {
        next(error)
    }
})

router.patch('/:id/status', requireAuth, requireAdmin, async (req, res, next) => {
    try {
        const status = typeof req.body.status === 'string' ? req.body.status : undefined

        if (!status || !bookingStatuses.includes(status as never)) {
            res.status(400).json({ message: 'Stato prenotazione non valido' })
            return
        }

        const booking = await Booking.findById(req.params.id)

        if (!booking) {
            res.status(404).json({ message: 'Prenotazione non trovata' })
            return
        }

        const previousStatus = booking.status

        if (status === 'confirmed') {
            const isAlreadyBooked = await hasOverlappingBooking({
                serviceId: booking.service,
                startAt: booking.startAt,
                endAt: booking.endAt,
                excludeBookingId: booking._id.toString()
            })

            if (isAlreadyBooked) {
                res.status(409).json({ message: 'Esiste già una prenotazione' })
                return
            }
        }

        booking.status = status
        await booking.save()

        const customerId = booking.user.toString()
        const statusChanged = previousStatus !== status
        const event = status === 'confirmed'
            ? 'booking:accepted'
            : status === 'rejected'
                ? 'booking:rejected'
                : null
        const message = status === 'confirmed'
            ? 'La tua prenotazione è stata confermata.'
            : 'La tua prenotazione è stata rifiutata.'

        await booking.populate('user', 'name email')

        const bookingResponse = mapBookingForClientResponse(booking)

        if (statusChanged && event) {
            emitToUser(customerId, event, {
                booking: bookingResponse,
                message
            })
        }

        res.json({ booking: bookingResponse })
    } catch (error) {
        next(error)
    }
})

export default router