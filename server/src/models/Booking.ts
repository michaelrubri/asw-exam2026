import { Schema, model, type HydratedDocument, type InferSchemaType } from 'mongoose'

export const bookingStatuses = [
    'pending',
    'confirmed',
    'cancelled',
    'rejected'
] as const

const bookingSchema = new Schema(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        service: {
            type: Schema.Types.ObjectId,
            ref: 'Service',
            required: true
        },
        startAt: {
            type: Date,
            required: true
        },
        endAt: {
            type: Date,
            required: true
        },
        status: {
            type: String,
            enum: bookingStatuses,
            default: 'pending'
        },
        note: {
            type: String,
            trim: true,
            maxlength: 600,
            default: null
        }
    },
    {
        timestamps: true
    }
)

export type BookingSchema = InferSchemaType<typeof bookingSchema>
export type BookingDocument = HydratedDocument<BookingSchema>

export const Booking = model('Booking', bookingSchema)