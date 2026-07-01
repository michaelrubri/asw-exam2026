import mongoose from 'mongoose'

export const connectDB = async (): Promise<void> => {
    try {
        const mongoUri = process.env.MONGODB_URI

        if (!mongoUri) {
            throw new Error('MONGODB_URI non definita nel file .env')
        }

        await mongoose.connect(mongoUri)
        console.log('Connessione a MongoDB riuscita')
    } catch (error) {
        console.error('Errore durante la connessione a MongoDB:', error)
        process.exit(1)
    }
}