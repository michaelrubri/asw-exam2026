import { Schema, model, type InferSchemaType, type HydratedDocument } from 'mongoose'

export const serviceCategories = [
    'estetica_base',
    'estetica_sensoriale',
    'estetica_avanzata'
] as const

export type ServiceCategory = (typeof serviceCategories)[number]

const serviceSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 40
        },
        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            maxlength: 40
        },
        category: {
            type: String,
            enum: serviceCategories,
            required: true
        },
        lead: {
            type: String,
            required: true,
            maxlength: 120
        },
        description: {
            type: String,
            required: true,
            trim: true,
            maxlength: 1200
        },
        durationInMinutes: {
            type: Number,
            required: true,
            min: 15,
            max: 120
        },
        price: {
            type: Number,
            min: 0,
            default: null
        },
        active: {
            type: Boolean,
            default: true
        },
        order: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
)

export type ServiceSchema = InferSchemaType<typeof serviceSchema>
export type ServiceType = Omit<ServiceSchema, 'createdAt' | 'updatedAt'>
export type ServiceDocument = HydratedDocument<ServiceSchema>

export const Service = model('Service', serviceSchema)