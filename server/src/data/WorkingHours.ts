import type { WeeklyWorkingDay } from '../models/Time.js'

export const slotStepInMinutes = 15

export const weeklyWorkingHours: WeeklyWorkingDay[] = [
    {
        dayOfWeek: 0,
        name: 'Domenica',
        open: false,
        intervals: []
    },
    {
        dayOfWeek: 1,
        name: 'Lunedi',
        open: false,
        intervals: []
    },
    {
        dayOfWeek: 2,
        name: 'Martedi',
        open: true,
        intervals: [{ startTime: '09:00', endTime: '19:00' }]
    },
    {
        dayOfWeek: 3,
        name: 'Mercoledi',
        open: true,
        intervals: [{ startTime: '09:00', endTime: '19:00' }]
    },
    {
        dayOfWeek: 4,
        name: 'Giovedi',
        open: true,
        intervals: [{ startTime: '09:00', endTime: '19:00' }]
    },
    {
        dayOfWeek: 5,
        name: 'Venerdi',
        open: true,
        intervals: [{ startTime: '09:00', endTime: '19:00' }]
    },
    {
        dayOfWeek: 6,
        name: 'Sabato',
        open: true,
        intervals: [{ startTime: '09:00', endTime: '17:00' }]
    }
]