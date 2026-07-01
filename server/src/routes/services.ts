import { Router } from 'express'
import { requireAdmin, requireAuth } from '../middleware/auth.js'
import { Service, serviceCategories, type ServiceCategory, type ServiceDocument } from '../models/Service.js'

const router = Router()

const mapServiceForClientResponse = (service: ServiceDocument) => ({
    id: service._id.toString(),
    name: service.name,
    slug: service.slug,
    category: service.category,
    lead: service.lead,
    description: service.description,
    durationInMinutes: service.durationInMinutes,
    price: service.price ?? null,
    active: service.active,
    order: service.order
})

router.get('/admin', requireAuth, requireAdmin, async (_req, res, next) => {
    try {
        const services = await Service.find()

        res.json({ services: services.map(mapServiceForClientResponse) })
    } catch (error) {
        next(error)
    }
})

router.patch('/admin/:id', requireAuth, requireAdmin, async (req, res, next) => {
    try {
        const { name, category, lead, description, durationInMinutes, price, active } = req.body as {
            name?: string
            category?: ServiceCategory
            lead?: string
            description?: string
            durationInMinutes?: number
            price?: number | null
            active?: boolean
        }

        const updates: {
            name?: string
            category?: ServiceCategory
            lead?: string
            description?: string
            durationInMinutes?: number
            price?: number | null
            active?: boolean
        } = {}

        if (name !== undefined) {
            const normalizedName = name.trim()

            if (normalizedName.length < 2 || normalizedName.length > 40) {
                res.status(400).json({ message: 'Titolo obbligatorio, minimo 2 caratteri e massimo 40 caratteri' })
                return
            }

            updates.name = normalizedName
        }

        if (category !== undefined) {
            if (!serviceCategories.includes(category)) {
                res.status(400).json({ message: 'Categoria del servizio non valida' })
                return
            }

            updates.category = category
        }

        if (lead !== undefined) {
            if (lead.trim().length === 0 || lead.length > 120) {
                res.status(400).json({ message: 'Introduzione non vuota e massimo 120 caratteri' })
                return
            }

            updates.lead = lead.trim()
        }

        if (description !== undefined) {
            if (description.trim().length === 0 || description.length > 1200) {
                res.status(400).json({ message: 'Descrizione non vuota e massimo 1200 caratteri' })
                return
            }

            updates.description = description.trim()
        }

        if (durationInMinutes !== undefined) {
            if (!Number.isInteger(durationInMinutes) || durationInMinutes < 15 || durationInMinutes > 120) {
                res.status(400).json({ message: 'La durata deve essere un numero intero tra 15 e 120 minuti' })
                return
            }

            updates.durationInMinutes = durationInMinutes
        }

        if (price !== undefined) {
            if (price !== null && (!Number.isFinite(price) || price < 0)) {
                res.status(400).json({ message: 'Il prezzo deve essere un numero positivo' })
                return
            }

            updates.price = price
        }

        if (active !== undefined) {
            updates.active = active
        }

        const service = await Service.findByIdAndUpdate(req.params.id, updates, {
            new: true,
            runValidators: true
        })

        if (!service) {
            res.status(404).json({ message: 'Servizio non trovato' })
            return
        }

        res.json({ service: mapServiceForClientResponse(service) })
    } catch (error) {
        next(error)
    }
})

router.get('/', async (req, res, next) => {
    try {
        const category = typeof req.query.category === 'string'
            ? req.query.category
            : undefined

        if (category && !serviceCategories.includes(category as ServiceCategory)) {
            res.status(400).json({ message: 'Categoria del servizio non valida' })
            return
        }

        const filters: {
            active: true
            category?: ServiceCategory
        } = {
            active: true,
            ...(category ? { category: category as ServiceCategory } : {})
        }

        const services = await Service.find(filters)

        res.json({ services: services.map(mapServiceForClientResponse) })
    } catch (error) {
        next(error)
    }
})

router.get('/page/:slug', async (req, res, next) => {
    try {
        const service = await Service.findOne({ slug: req.params.slug })

        if (!service) {
            res.status(404).json({ message: 'Servizio non trovato' })
            return
        }

        res.json({ service: mapServiceForClientResponse(service) })
    } catch (error) {
        next(error)
    }
})

export default router