import type { Server as HttpServer } from 'node:http'
import { Server } from 'socket.io'
import { isClientOriginAllowed } from './config/cors.js'
import { User } from './models/User.js'
import { verifyAuthToken } from './utils/token.js'

const userRoom = (userId: string): string => `user:${userId}`

let io: Server | null = null

export const initializeRealtimeServer = (httpServer: HttpServer): void => {
    io = new Server(httpServer, {
        cors: {
            origin: (origin, callback) => {
                if (isClientOriginAllowed(origin)) {
                    callback(null, true)
                    return
                }

                callback(new Error('Origine non consentita da CORS'))
            }
        }
    })

    io.use(async (socket, next) => {
        try {
            const token = socket.handshake.auth.token

            if (typeof token !== 'string') {
                next(new Error('Token di autenticazione mancante'))
                return
            }

            const payload = verifyAuthToken(token)

            if (!payload) {
                next(new Error('Token di autenticazione non valido'))
                return
            }

            const user = await User.findById(payload.id)

            if (!user) {
                next(new Error('Utente non trovato'))
                return
            }

            socket.data.userId = user._id.toString()
            next()
        } catch {
            next(new Error('Connessione realtime non autorizzata'))
        }
    })

    io.on('connection', (socket) => {
        socket.join(userRoom(socket.data.userId))
    })
}

export const emitToUser = (
    userId: string,
    event: 'booking:accepted' | 'booking:rejected',
    payload: unknown
): void => {
    io?.to(userRoom(userId)).emit(event, payload)
}