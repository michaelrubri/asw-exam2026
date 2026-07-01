import { Router } from 'express'
import { User, type UserDocument } from '../models/User.js'
import { hashPassword, verifyPassword } from '../utils/password.js'
import { createAuthToken } from '../utils/token.js'

const router = Router()
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const normalizeEmail = (email: string): string => email.trim().toLowerCase()

const mapUserForClientResponse = (user: UserDocument) => ({
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role
})

router.post('/register', async (req, res, next) => {
    try {
        const { name, email, password } = req.body as {
            name?: string
            email?: string
            password?: string
        }

        if (!name || name.trim().length < 2) {
            res.status(400).json({ message: 'Il nome deve contenere almeno 2 caratteri' })
            return
        }

        if (!email || !emailRegex.test(email)) {
            res.status(400).json({ message: 'Email non valida' })
            return
        }

        if (!password || password.length < 8) {
            res.status(400).json({ message: 'La password deve contenere almeno 8 caratteri' })
            return
        }

        const existingUser = await User.findOne({ email: normalizeEmail(email) })

        if (existingUser) {
            res.status(409).json({ message: 'Email già registrata' })
            return
        }

        const user = await User.create({
            name: name.trim(),
            email: normalizeEmail(email),
            hashedPassword: hashPassword(password)
        })

        const token = createAuthToken({
            id: user._id.toString(),
            role: user.role
        })

        res.status(200).json({
            user: mapUserForClientResponse(user),
            token
        })
    } catch (error) {
        next(error)
    }
})

router.post('/login', async (req, res, next) => {
    try {
        const { email, password } = req.body as {
            email?: string
            password?: string
        }

        if (!email || !password) {
            res.status(400).json({ message: 'Email e password sono obbligatorie' })
            return
        }

        const user = await User
            .findOne({ email: normalizeEmail(email) })
            .select('+hashedPassword')

        if (!user || !verifyPassword(password, user.hashedPassword)) {
            res.status(401).json({ message: 'Credenziali non valide' })
            return
        }

        const token = createAuthToken({
            id: user._id.toString(),
            role: user.role
        })

        res.json({
            user: mapUserForClientResponse(user),
            token
        })
    } catch (error) {
        next(error)
    }
})

export default router