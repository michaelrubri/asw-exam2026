import type { Types } from 'mongoose'
import { weeklyWorkingHours, slotStepInMinutes } from '../data/WorkingHours.js'
import type { TimeRangeSchema } from '../models/Time.js'
import { AvailabilityException } from '../models/AvailabilityException.js'
import { Booking } from '../models/Booking.js'

type AvailabilitySlot = {
    startTime: string
    endTime: string
    startAt: string
    endAt: string
}

export type DayAvailability = {
    date: string
    open: boolean
    reason: string | null
    intervals: TimeRangeSchema[]
    slots: AvailabilitySlot[]
}

const dateRegex = /^\d{4}-\d{2}-\d{2}$/
const timeRegex = /^([0-1]\d|2[0-3]):([0-5]\d)$/

export const isValidDate = (date: string): boolean => {
    if (!dateRegex.test(date)) {
        return false
    }

    const completeDate = new Date(date)

    if (Number.isNaN(completeDate.getTime())) {
        return false
    }

    return completeDate.toISOString().slice(0, 10) === date
}

export const timeToMinutes = (time: string): number => {
    const match = time.match(timeRegex)

    if (!match) {
        throw new Error(`Orario non valido: ${time}`)
    }

    return Number(match[1]) * 60 + Number(match[2])
}

const minutesToTime = (minutes: number): string => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60

    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`
}

const dateTimeToCompleteDate = (date: string, minutes: number): Date => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60

    return new Date(`${date}T${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`)
}

const rangesOverlap = (
    newStart: Date,
    newEnd: Date,
    existingStart: Date,
    existingEnd: Date,
): boolean => newStart < existingEnd && newEnd > existingStart

const getDayOfWeek = (date: string): number => {
    return new Date(date).getUTCDay()
}

const getBaseIntervals = (date: string): TimeRangeSchema[] => {
    const dayOfWeek = getDayOfWeek(date)
    const workingDay = weeklyWorkingHours.find(
        (workingDay) => workingDay.dayOfWeek === dayOfWeek
    )

    if (!workingDay || !workingDay.open) {
        return []
    }

    return workingDay.intervals
}

export const getAvailabilityForDate = async ({
    date,
    serviceId,
    durationInMinutes,
}: {
    date: string
    serviceId: Types.ObjectId
    durationInMinutes: number
}): Promise<DayAvailability> => {
    const exception = await AvailabilityException.findOne({ date })
    const reason = exception?.reason ?? null
    const intervals = exception
        ? exception.open && exception.intervals.length > 0
            ? exception.intervals
            : exception.open
                ? getBaseIntervals(date)
                : []
        : getBaseIntervals(date)

    const dayStart = dateTimeToCompleteDate(date, 0)
    const minutesPerDay = 24 * 60
    const dayEnd = dateTimeToCompleteDate(date, minutesPerDay)
    const blockingBookings = await Booking.find({
        service: serviceId,
        status: { $in: ['pending', 'confirmed'] },
        startAt: { $lt: dayEnd },
        endAt: { $gt: dayStart },
    })

    const slots = intervals.flatMap((interval) => {
        const intervalStart = timeToMinutes(interval.startTime)
        const intervalEnd = timeToMinutes(interval.endTime)
        const lastStart = intervalEnd - durationInMinutes
        const intervalSlots: AvailabilitySlot[] = []

        for (let start = intervalStart; start <= lastStart; start += slotStepInMinutes) {
            const end = start + durationInMinutes
            const startAt = dateTimeToCompleteDate(date, start)
            const endAt = dateTimeToCompleteDate(date, end)
            const isBlocked = blockingBookings.some((booking) => (
                rangesOverlap(startAt, endAt, booking.startAt, booking.endAt)
            ))

            if (!isBlocked) {
                intervalSlots.push({
                    startTime: minutesToTime(start),
                    endTime: minutesToTime(end),
                    startAt: startAt.toISOString(),
                    endAt: endAt.toISOString(),
                })
            }
        }

        return intervalSlots
    })

    return {
        date,
        open: intervals.length > 0,
        reason,
        intervals,
        slots,
    }
}