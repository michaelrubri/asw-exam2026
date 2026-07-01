import 'dotenv/config'
import mongoose from 'mongoose'
import { connectDB } from '../config/db.js'
import { services } from '../data/Services.js'
import { Service } from '../models/Service.js'

const seedServices = async (): Promise<void> => {
    await connectDB()

    for (const service of services) {
        await Service.updateOne(
            { slug: service.slug },
            { $set: service },
            { upsert: true }
        )
    }

    console.log(`Catalogo servizi aggiornato: ${services.length} servizi`)
    await mongoose.disconnect()
}

seedServices().catch(async (error: unknown) => {
    console.error('Errore durante il seed dei servizi:', error)
    await mongoose.disconnect()
    process.exit(1)
})