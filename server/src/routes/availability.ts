import { Router } from 'express'
import { Service } from '../models/Service.js'
import { getAvailabilityForDate, isValidDate, type DayAvailability } from '../utils/availability.js'

const router = Router()

router.get('/slots', async (req, res, next) => {
    try {
        const date = typeof req.query.date === 'string'
            ? req.query.date
            : undefined
        const serviceSlug = typeof req.query.serviceSlug === 'string'
            ? req.query.serviceSlug
            : undefined

        if (!date || !isValidDate(date)) {
            res.status(400).json({ message: 'Parametro date obbligatorio in formato YYYY-MM-DD' })
            return
        }

        if (!serviceSlug) {
            res.status(400).json({ message: 'Parametro serviceSlug obbligatorio' })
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

        const availability: DayAvailability = await getAvailabilityForDate({
            date,
            serviceId: service._id,
            durationInMinutes: service.durationInMinutes
        })

        res.json({
            service: {
                id: service._id.toString(),
                name: service.name,
                slug: service.slug,
                durationInMinutes: service.durationInMinutes
            },
            availability
        })
    } catch (error) {
        next(error)
    }
})

export default router