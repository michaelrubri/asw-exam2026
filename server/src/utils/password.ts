import { pbkdf2Sync, randomBytes, timingSafeEqual } from 'node:crypto'

const iterations = 120000
const keyLength = 64
const hashAlgorithm = 'sha512'

export const hashPassword = (password: string): string => {
    const salt = randomBytes(16).toString('hex')
    const hash = pbkdf2Sync(password, salt, iterations, keyLength, hashAlgorithm).toString('hex')

    return `${iterations}:${salt}:${hash}`
}

export const verifyPassword = (password: string, storedHash: string): boolean => {
    const [iterations, salt, originalHash] = storedHash.split(':')

    if (!iterations || !salt || !originalHash) {
        return false
    }

    const hash = pbkdf2Sync(
        password,
        salt,
        Number(iterations),
        keyLength,
        hashAlgorithm,
    ).toString('hex')

    const originalBuffer = Buffer.from(originalHash, 'hex')
    const currentBuffer = Buffer.from(hash, 'hex')

    if (originalBuffer.length !== currentBuffer.length) {
        return false
    }

    return timingSafeEqual(originalBuffer, currentBuffer)
}