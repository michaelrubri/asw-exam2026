<template>
  <div class="admin-bookings-page">
    <section class="page-header">
      <div>
        <p class="title">Area admin</p>
        <h1>Prenotazioni in attesa</h1>
      </div>
      <button class="refresh-button" type="button" :disabled="loading" @click="loadData">
        Aggiorna
      </button>
    </section>

    <section v-if="!isAuthenticated" class="state-panel">
      <h2>Accesso richiesto</h2>
      <p>Accedi con un account amministratore per visualizzare le prenotazioni!</p>
      <button type="button" class="primary-action" @click="openAuthDialog">Accedi</button>
    </section>

    <section v-else-if="!isAdmin" class="state-panel">
      <h2>Permesso non disponibile</h2>
      <p>Questa pagina è riservata agli amministratori.</p>
    </section>

    <section v-else class="bookings-panel">
      <p v-if="message" class="message" :class="messageType">{{ message }}</p>

      <div v-if="loading" class="state-panel compact">
        <p>Caricamento prenotazioni...</p>
      </div>

      <div v-else-if="pendingBookings.length === 0" class="state-panel compact">
        <p>Non ci sono prenotazioni in attesa.</p>
      </div>

      <div v-else class="bookings-list">
        <article v-for="booking in pendingBookings" :key="booking.id" class="booking-card">
          <div class="booking-main">
            <h2>{{ serviceName(booking.service) }}</h2>
            <p class="booking-date">{{ formatDateTime(booking.startAt) }} - {{ formatTime(booking.endAt) }}</p>
            <p class="booking-info">Cliente: {{ customerName(booking) }}</p>
            <p v-if="booking.note" class="booking-note">{{ booking.note }}</p>
          </div>

          <div class="booking-actions">
            <button
                class="confirm-button"
                type="button"
                :disabled="updatingId === booking.id"
                @click="updateStatus(booking.id, 'confirmed')"
            >
              Conferma
            </button>
            <button
                class="reject-button"
                type="button"
                :disabled="updatingId === booking.id"
                @click="updateStatus(booking.id, 'rejected')"
            >
              Rifiuta
            </button>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ApiError, apiFetch, type Booking, type Service } from '@/lib/api'
import { useAuth } from '@/state_stores/auth'

const { token, isAuthenticated, isAdmin, initializeAuth, openAuthDialog } = useAuth()
const bookings = ref<Booking[]>([])
const services = ref<Service[]>([])
const loading = ref(false)
const updatingId = ref<string | null>(null)
const message = ref('')
const messageType = ref<'success' | 'error'>('success')

const pendingBookings = computed(() => (
  bookings.value
      .filter((booking) => booking.status === 'pending')
      .sort((a, b) => new Date(a.startAt).getTime() - new Date(b.startAt).getTime())
))

function setMessage(text: string, type: 'success' | 'error') {
  message.value = text
  messageType.value = type
}

function serviceName(serviceId: string) {
  return services.value.find((service) => service.id === serviceId)?.name ?? serviceId
}

function customerName(booking: Booking) {
  return booking.customer.name ?? booking.customer.id
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat('it-IT', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(value))
}

function formatTime(value: string) {
  return new Intl.DateTimeFormat('it-IT', {
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(value))
}

async function loadData() {
  if (!token.value || !isAdmin.value) return

  loading.value = true
  message.value = ''

  try {
    const [bookingsData, servicesData] = await Promise.all([
      apiFetch<{ bookings: Booking[] }>('/bookings', { token: token.value }),
      apiFetch<{ services: Service[] }>('/services')
    ])

    bookings.value = bookingsData.bookings
    services.value = servicesData.services
  } catch (error) {
    setMessage(error instanceof ApiError ? error.message : 'Impossibile caricare le prenotazioni', 'error')
  } finally {
    loading.value = false
  }
}

async function updateStatus(bookingId: string, status: 'confirmed' | 'rejected') {
  if (!token.value) return

  updatingId.value = bookingId
  message.value = ''

  try {
    const data = await apiFetch<{ booking: Booking }>(`/bookings/${bookingId}/status`, {
      method: 'PATCH',
      token: token.value,
      body: JSON.stringify({ status }),
    })

    bookings.value = bookings.value.map((booking) => (
      booking.id === bookingId ? data.booking : booking
    ))
    setMessage(status === 'confirmed' ? 'Prenotazione confermata.' : 'Prenotazione rifiutata.', 'success')
  } catch (error) {
    setMessage(error instanceof ApiError ? error.message : 'Aggiornamento non riuscito', 'error')
  } finally {
    updatingId.value = null
  }
}

onMounted(() => {
  initializeAuth()
  loadData()
})
</script>

<style scoped>
.admin-bookings-page {
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  padding: 32px 16px 56px;
  box-sizing: border-box;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.title {
  margin: 0 0 6px;
  color: #b85a8a;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 3px;
  font-size: 13px;
}

h1,
h2 {
  margin: 0;
  color: #222;
}

h1 {
  font-size: 36px;
  font-family: Arapey, Georgia, "Times New Roman", serif;
  font-weight: 500;
}

.refresh-button,
.primary-action,
.confirm-button,
.reject-button {
  min-height: 40px;
  padding: 0 14px;
  border-radius: 8px;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.refresh-button,
.primary-action {
  border: 0;
  background: #8b3f63;
  color: #fff;
}

.state-panel,
.bookings-panel {
  border: 1px solid rgba(184, 90, 138, 0.12);
  border-radius: 8px;
  background: #fff8fb;
  padding: 24px;
  box-shadow: 0 6px 18px rgba(17, 17, 17, 0.06);
}

.state-panel.compact {
  text-align: center;
}

.message {
  margin: 0 0 16px;
  font-weight: 700;
}

.message.success {
  color: #1f6f43;
}

.message.error {
  color: #a32626;
}

.bookings-list {
  display: grid;
  gap: 14px;
}

.booking-card {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  padding: 18px;
  border-radius: 8px;
  background: #fff;
  border: 1px solid rgba(0,0,0,0.08);
}

.booking-main {
  min-width: 0;
}

.booking-date,
.booking-info,
.booking-note {
  margin: 8px 0 0;
  color: #444;
}

.booking-note {
  padding: 10px 12px;
  background: #f8eef3;
  border-radius: 8px;
}

.booking-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.confirm-button {
  border: 0;
  background: #1f6f43;
  color: #fff;
}

.reject-button {
  border: 1px solid rgba(163, 38, 38, 0.28);
  background: #fff;
  color: #a32626;
}

button:disabled {
  opacity: .6;
  cursor: wait;
}

@media (max-width: 700px) {
  .page-header,
  .booking-card {
    align-items: stretch;
    flex-direction: column;
  }

  .booking-actions {
    align-items: stretch;
  }
}
</style>