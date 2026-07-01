import { Schema, type InferSchemaType } from "mongoose";

export const timeRangeSchema = new Schema(
    {
        startTime: {
            type: String,
            required: true,
            match: /^\d{2}:\d{2}$/
        },
        endTime: {
            type: String,
            required: true,
            match: /^\d{2}:\d{2}$/
        }
    },
    {
        _id: false
    }
)

export type TimeRangeSchema = InferSchemaType<typeof timeRangeSchema>

export type WeeklyWorkingDay = {
    dayOfWeek: number
    name: string
    open: boolean
    intervals: TimeRangeSchema[]
}