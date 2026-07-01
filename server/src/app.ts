import express from 'express'
import cors from 'cors'
import availabilityRoutes from './routes/availability.js'
import authRoutes from './routes/auth.js'
import bookingRoutes from './routes/bookings.js'
import serviceRoutes from './routes/services.js'
import { isClientOriginAllowed } from './config/cors.js'

const app = express()

app.use(
    cors({
        origin: (origin, callback) => {
            if (isClientOriginAllowed(origin)) {
                callback(null, true)
                return
            }

            callback(new Error('Origine non consentita da CORS'))
        }
    })
)

app.use(express.json())
app.use('/api/auth', authRoutes)
app.use('/api/services', serviceRoutes)
app.use('/api/availability', availabilityRoutes)
app.use('/api/bookings', bookingRoutes)

app.get('/api/health', (_req, res) => {
    res.json({
        status: 'ok',
        message: 'Backend centro estetico disponibile'
    })
})

app.use(
    (
        error: unknown,
        _req: express.Request,
        res: express.Response,
        _next: express.NextFunction
    ) => {
        console.error(error)
        res.status(500).json({ message: 'Errore del server' })
    }
)

export default app