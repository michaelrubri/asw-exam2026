import { Schema, model } from 'mongoose'
import { timeRangeSchema } from './Time.js'

const availabilityExceptionSchema = new Schema(
    {
        date: {
            type: String,
            required: true,
            unique: true
        },
        open: {
            type: Boolean,
            default: false
        },
        intervals: {
            type: [timeRangeSchema],
            default: []
        },
        reason: {
            type: String,
            trim: true,
            maxlength: 240,
            default: null
        }
    },
    {
        timestamps: true
    }
)

export const AvailabilityException = model('AvailabilityException', availabilityExceptionSchema)