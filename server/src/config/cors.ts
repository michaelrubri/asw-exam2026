const defaultClientOrigins = [
    'http://localhost:5173',
    'http://127.0.0.1:5173'
]

const configuredClientOrigins = process.env.CLIENT_URL
    ? process.env.CLIENT_URL
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean)
    : []

const allowedClientOrigins = Array.from(
    new Set([
        ...defaultClientOrigins,
        ...configuredClientOrigins
    ])
)

const isLocalDevelopmentOrigin = (origin: string): boolean => {
    if (process.env.NODE_ENV === 'production') {
        return false
    }

    try {
        const url = new URL(origin)

        return ['localhost', '127.0.0.1'].includes(url.hostname)
    } catch {
        return false
    }
}

export const isClientOriginAllowed = (
    origin: string | undefined
): boolean => {
    if (!origin) {
        return true
    }

    return (
        allowedClientOrigins.includes(origin) ||
        isLocalDevelopmentOrigin(origin)
    )
}