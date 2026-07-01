import { createHmac } from 'node:crypto'

type TokenPayload = {
    id: string
    role: string
    exp: number
}

const getSecret = (): string => {
    const secret = process.env.AUTH_TOKEN_SECRET

    if (!secret) {
        throw new Error('AUTH_TOKEN_SECRET non definita')
    }

    return secret
}

const encodeBase64Url = (value: string): string => {
    return Buffer.from(value).toString('base64url')
}

const sign = (value: string): string => {
    return createHmac('sha256', getSecret()).update(value).digest('base64url')
}

export const createAuthToken = (payload: Omit<TokenPayload, 'exp'>): string => {
    const sevenDaysInSeconds = 7 * 24 * 60 * 60

    const tokenPayload: TokenPayload = {
        ...payload,
        exp: Math.floor(Date.now() / 1000) + sevenDaysInSeconds
    }

    const body = encodeBase64Url(JSON.stringify(tokenPayload))
    const signature = sign(body)

    return `${body}.${signature}`
}

export const verifyAuthToken = (token: string): TokenPayload | null => {
    const [body, signature] = token.split('.')

    if (!body || !signature || sign(body) !== signature) {
        return null
    }

    try {
        const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as TokenPayload

        if (!payload.id || !payload.role || payload.exp < Math.floor(Date.now() / 1000)) {
            return null
        }

        return payload
    } catch {
        return null
    }
}