import { Schema, model, type HydratedDocument, type InferSchemaType } from 'mongoose'

const userSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 30
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            maxlength: 60
        },
        hashedPassword: {
            type: String,
            required: true,
            select: false
        },
        role: {
            type: String,
            enum: ['customer', 'admin'],
            default: 'customer'
        }
    },
    {
        timestamps: true
    }
)

export type UserSchema = InferSchemaType<typeof userSchema>
export type UserDocument = HydratedDocument<UserSchema>

export const User = model('User', userSchema)