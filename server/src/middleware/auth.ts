import type { NextFunction, Request, Response } from 'express'
import { User } from '../models/User.js'
import { verifyAuthToken } from '../utils/token.js'

type AuthenticatedUser = {
    id: string
    name: string
    email: string
    role: string
}

export type AuthenticatedRequest = Request & {
    user?: AuthenticatedUser
}

export const requireAuth = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    const authorization = req.header('Authorization')
    const token = authorization?.startsWith('Token ')
        ? authorization.slice('Token '.length)
        : null

    if (!token) {
        res.status(401).json({ message: 'Token di autenticazione mancante' })
        return
    }

    const payload = verifyAuthToken(token)

    if (!payload) {
        res.status(401).json({ message: 'Token di autenticazione non valido' })
        return
    }

    const user = await User.findById(payload.id)

    if (!user) {
        res.status(401).json({ message: 'Utente non trovato' })
        return
    }

    req.user = {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
    }

    next()
}

export const requireAdmin = (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): void => {
    if (req.user?.role !== 'admin') {
        res.status(403).json({ message: 'Permesso riservato agli amministratori' })
        return
    }

    next()
}