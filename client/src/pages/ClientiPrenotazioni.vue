<template>
  <div class="customer-bookings-page">
    <section class="page-header">
      <div>
        <p class="title">Area cliente</p>
        <h1>Le mie prenotazioni</h1>
      </div>
      <button class="refresh-button" type="button" :disabled="loading" @click="loadData">
        Aggiorna
      </button>
    </section>

    <section v-if="!isAuthenticated" class="state-panel">
      <h2>Accesso richiesto</h2>
      <p>Accedi per visualizzare lo storico e lo stato delle tue prenotazioni.</p>
      <button type="button" class="primary-action" @click="openAuthDialog">Accedi</button>
    </section>

    <section v-else class="bookings-panel">
      <p v-if="message" class="message error">{{ message }}</p>

      <div v-if="loading" class="state-panel compact">
        <p>Caricamento prenotazioni...</p>
      </div>

      <div v-else-if="bookings.length === 0" class="state-panel compact">
        <p>Non hai ancora prenotazioni.</p>
      </div>

      <template v-else>
        <section class="booking-group">
          <h2>Prenotazioni</h2>
          <div v-if="upcomingBookings.length === 0" class="empty-group">
            Nessuna prenotazione futura.
          </div>
          <div v-else class="bookings-list">
            <article v-for="booking in upcomingBookings" :key="booking.id" class="booking-card">
              <div class="booking-main">
                <div class="booking-title-row">
                  <h3>{{ serviceName(booking.service) }}</h3>
                  <span class="status" :class="booking.status">{{ statusLabel(booking.status) }}</span>
                </div>
                <p class="booking-date">{{ formatDateTime(booking.startAt) }} - {{ formatTime(booking.endAt) }}</p>
                <p class="booking-info">{{ serviceDetails(booking.service) }}</p>
                <p v-if="booking.note" class="booking-note">{{ booking.note }}</p>
              </div>
            </article>
          </div>
        </section>

        <section class="booking-group">
          <h2>Storico servizi</h2>
          <div v-if="pastBookings.length === 0" class="empty-group">
            Non esiste ancora uno storico dei servizi.
          </div>
          <div v-else class="bookings-list">
            <article v-for="booking in pastBookings" :key="booking.id" class="booking-card">
              <div class="booking-main">
                <div class="booking-title-row">
                  <h3>{{ serviceName(booking.service) }}</h3>
                  <span class="status" :class="booking.status">{{ statusLabel(booking.status) }}</span>
                </div>
                <p class="booking-date">{{ formatDateTime(booking.startAt) }} - {{ formatTime(booking.endAt) }}</p>
                <p class="booking-info">{{ serviceDetails(booking.service) }}</p>
                <p v-if="booking.note" class="booking-note">{{ booking.note }}</p>
              </div>
            </article>
          </div>
        </section>
      </template>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { ApiError, apiFetch, type Booking, type Service } from '@/lib/api'
import { useAuth } from '@/state_stores/auth'
import { useSocket } from '@/state_stores/socket'

const { token, isAuthenticated, initializeAuth, openAuthDialog } = useAuth()
const { latestBookingUpdate } = useSocket()

const bookings = ref<Booking[]>([])
const services = ref<Service[]>([])
const loading = ref(false)
const message = ref('')
const now = ref(new Date())

const upcomingBookings = computed(() => (
  bookings.value
      .filter((booking) => new Date(booking.endAt) >= now.value)
      .sort((a, b) => new Date(a.startAt).getTime() - new Date(b.startAt).getTime())
))

const pastBookings = computed(() => (
  bookings.value
      .filter((booking) => new Date(booking.endAt) < now.value)
      .sort((a, b) => new Date(b.startAt).getTime() - new Date(a.startAt).getTime())
))

function serviceById(serviceId: string) {
  return services.value.find((service) => service.id === serviceId)
}

function serviceName(serviceId: string) {
  return serviceById(serviceId)?.name ?? serviceId
}

function serviceDetails(serviceId: string) {
  const service = serviceById(serviceId)

  if (!service) {
    return 'Dettagli servizio non disponibili'
  }

  const category = service.category.replaceAll('_', ' ')
  const price = service.price !== null ? `${service.price} euro` : ''

  return `${category} - ${service.durationInMinutes} min - ${price}`
}

function statusLabel(status: Booking['status']) {
  const labels: Record<Booking['status'], string> = {
    pending: 'In attesa',
    confirmed: 'Confermato',
    rejected: 'Rifiutato',
    cancelled: 'Annullato',
  }

  return labels[status]
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat('it-IT', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

function formatTime(value: string) {
  return new Intl.DateTimeFormat('it-IT', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

async function loadData() {
  if (!token.value) return

  loading.value = true
  message.value = ''
  now.value = new Date()

  try {
    const [bookingsData, servicesData] = await Promise.all([
      apiFetch<{ bookings: Booking[] }>('/bookings/myreservations', { token: token.value }),
      apiFetch<{ services: Service[] }>('/services'),
    ])

    bookings.value = bookingsData.bookings
    services.value = servicesData.services
  } catch (error) {
    message.value = error instanceof ApiError ? error.message : 'Impossibile caricare le prenotazioni'
  } finally {
    loading.value = false
  }
}

watch(latestBookingUpdate, (update) => {
  if (!update) return

  bookings.value = bookings.value.map((booking) => (
    booking.id === update.booking.id ? update.booking : booking
  ))
  now.value = new Date()
})

onMounted(() => {
  initializeAuth()
  loadData()
})
</script>

<style scoped>
.customer-bookings-page {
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
h2,
h3 {
  margin: 0;
  color: #222;
}

h1 {
  font-size: 36px;
  font-family: Arapey, Georgia, "Times New Roman", serif;
  font-weight: 500;
}

.refresh-button,
.primary-action {
  min-height: 40px;
  padding: 0 14px;
  border: 0;
  border-radius: 8px;
  background: #8b3f63;
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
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

.message.error {
  margin: 0 0 16px;
  color: #a32626;
  font-weight: 700;
}

.booking-group + .booking-group {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid rgba(184, 90, 138, 0.16);
}

.booking-group h2 {
  margin-bottom: 14px;
  color: #8b3f63;
}

.empty-group {
  padding: 16px;
  border-radius: 8px;
  background: #fff;
  color: #555;
  text-align: center;
}

.bookings-list {
  display: grid;
  gap: 14px;
}

.booking-card {
  padding: 18px;
  border-radius: 8px;
  background: #fff;
  border: 1px solid rgba(0,0,0,0.08);
}

.booking-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.booking-date,
.booking-info,
.booking-note {
  margin: 8px 0 0;
  color: #444;
}

.booking-info {
  text-transform: capitalize;
}

.booking-note {
  padding: 10px 12px;
  background: #f8eef3;
  border-radius: 8px;
}

.status {
  flex-shrink: 0;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 800;
}

.status.pending {
  background: #fff2cc;
  color: #806000;
}

.status.confirmed {
  background: #dff3e8;
  color: #1f6f43;
}

.status.rejected {
  background: #f9dddd;
  color: #a32626;
}

.status.cancelled {
  background: #ececec;
  color: #555;
}

button:disabled {
  opacity: .6;
  cursor: wait;
}

@media (max-width: 700px) {
  .page-header,
  .booking-title-row {
    align-items: stretch;
    flex-direction: column;
  }

  .status {
    align-self: flex-start;
  }
}
</style>