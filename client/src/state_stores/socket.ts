import { ref } from 'vue'
import { io, type Socket } from 'socket.io-client'
import type { Booking } from '@/lib/api'

type BookingNotificationEvent = {
  booking: Booking
  message: string
}

const getDefaultSocketUrl = (): string => {
  return `http://${window.location.hostname}:3000`
}

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || getDefaultSocketUrl()
const latestBookingUpdate = ref<BookingNotificationEvent | null>(null)
const notificationMessage = ref('')
const notificationType = ref<'success' | 'error'>('success')

let socket: Socket | null = null
let connectedToken: string | null = null
let messageTimer: number | null = null

const showNotification = (
  event: 'booking:accepted' | 'booking:rejected',
  payload: BookingNotificationEvent
) => {
  latestBookingUpdate.value = payload
  notificationMessage.value = payload.message
  notificationType.value = event === 'booking:accepted' ? 'success' : 'error'

  if (messageTimer !== null) {
    window.clearTimeout(messageTimer)
  }

  messageTimer = window.setTimeout(() => {
    notificationMessage.value = ''
    messageTimer = null
  }, 8000)
}

export const connect = (token: string): void => {
  if (socket && connectedToken === token) {
    if (!socket.connected) {
      socket.connect()
    }
    return
  }

  disconnect()
  connectedToken = token
  socket = io(SOCKET_URL, { auth: { token }})

  socket.on('booking:accepted', (payload: BookingNotificationEvent) => {
    showNotification('booking:accepted', payload)
  })

  socket.on('booking:rejected', (payload: BookingNotificationEvent) => {
    showNotification('booking:rejected', payload)
  })
}

export const disconnect = (): void => {
  socket?.removeAllListeners()
  socket?.disconnect()
  socket = null
  connectedToken = null
  latestBookingUpdate.value = null
  notificationMessage.value = ''

  if (messageTimer !== null) {
    window.clearTimeout(messageTimer)
    messageTimer = null
  }
}

export const useSocket = () => {
  const clearNotification = () => {
    notificationMessage.value = ''

    if (messageTimer !== null) {
      window.clearTimeout(messageTimer)
      messageTimer = null
    }
  }

  return {
    latestBookingUpdate,
    notificationMessage,
    notificationType,
    clearNotification
  }
}