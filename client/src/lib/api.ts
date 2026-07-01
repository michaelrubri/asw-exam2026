function getDefaultApiUrl(): string {
  return `http://${window.location.hostname}:3000/api`
}

const API_URL = import.meta.env.VITE_API_URL || getDefaultApiUrl()

export type AuthUser = {
  id: string
  name: string
  email: string
  role: string
}

export type AuthResponse = {
  user: AuthUser
  token: string
}

export type Service = {
  id: string
  name: string
  slug: string
  category: string
  lead: string
  description: string
  durationInMinutes: number
  price: number | null
  active: boolean
  order: number
}

export type AvailabilitySlot = {
  startTime: string
  endTime: string
  startAt: string
  endAt: string
}

export type Booking = {
  id: string
  customer: {
    id: string
    name: string | null
    email: string | null
  }
  service: string
  startAt: string
  endAt: string
  status: 'pending' | 'confirmed' | 'cancelled' | 'rejected'
  note: string | null
  createdAt: string
  updatedAt: string
}

type ApiOptions = RequestInit & {
  token?: string | null
}

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export async function apiFetch<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  if (options.token) {
    headers.set('Authorization', `Token ${options.token}`)
  }

  let response: Response

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
    })
  } catch {
    throw new ApiError('Server non raggiungibile o richiesta bloccata dal browser', 0)
  }
  const text = await response.text()
  const data = text ? JSON.parse(text) : null

  if (!response.ok) {
    throw new ApiError(data?.message || 'Richiesta non riuscita', response.status)
  }

  return data as T
}