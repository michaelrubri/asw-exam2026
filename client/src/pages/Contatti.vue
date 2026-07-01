<template>
  <div class="contatti-page">
    <section class="info-top">
      <div class="orari">
        <h2 class="section-title">Orari di apertura</h2>
        <ul class="orari-list">
          <li><strong>Lunedì:</strong> Chiuso</li>
          <li><strong>Martedì:</strong> 09:00 – 19:00</li>
          <li><strong>Mercoledì:</strong> 09:00 – 19:00</li>
          <li><strong>Giovedì:</strong> 09:00 – 19:00</li>
          <li><strong>Venerdì:</strong> 09:00 – 19:00</li>
          <li><strong>Sabato:</strong> 09:00 – 17:00</li>
          <li><strong>Domenica:</strong> Chiuso</li>
        </ul>
      </div>

      <div class="contatti">
        <h2 class="section-title">Contatti</h2>
        <p><strong>Telefono:</strong> <a href="tel:+393299780211">+39 329 978 0211</a></p>
        <p><strong>Email:</strong> <a href="mailto:michael.rubri@gmail.com">michael.rubri@gmail.com</a></p>
      </div>
    </section>

    <section class="booking-section">
      <div class="booking-copy">
        <h2 class="section-title">Prenota un servizio</h2>
        <p class="booking-intro">
          Scegli il servizio, il giorno e la fascia oraria. La richiesta verrà inviata e appena possibile le sarà fornita
          la conferma.
        </p>
      </div>

      <form class="booking-form" @submit.prevent="submitBooking">
        <label class="form-field">
          <span>Servizio</span>
          <select v-model="bookingForm.slug" :disabled="servicesLoading" required>
            <option value="" disabled>
              {{ servicesLoading ? 'Caricamento servizi...' : 'Seleziona un servizio' }}
            </option>
            <option v-for="service in services" :key="service.id" :value="service.slug">
              {{ service.name }} - {{ service.durationInMinutes }} min - {{ service.price }}€
            </option>
          </select>
        </label>

        <label class="form-field">
          <span>Giorno</span>
          <input v-model="bookingForm.date" type="date" :min="tomorrow" required>
        </label>

        <label class="form-field">
          <span>Fascia oraria</span>
          <select
              v-model="bookingForm.startTime"
              :disabled="slotsLoading || !bookingForm.slug || !bookingForm.date || slots.length === 0"
              required
          >
            <option value="" disabled>
              {{ slotPlaceholder }}
            </option>
            <option v-for="slot in slots" :key="slot.startAt" :value="slot.startTime">
              {{ slot.startTime }} - {{ slot.endTime }}
            </option>
          </select>
        </label>

        <label class="form-field form-field-wide">
          <span>Note</span>
          <textarea
              v-model="bookingForm.note"
              maxlength="600"
              rows="4"
              placeholder="Preferenze o informazioni utili"
          />
        </label>

        <div class="booking-actions">
          <button
              v-if="!isAuthenticated"
              class="secondary-action"
              type="button"
              @click="openAuthDialog"
          >
            Accedi per prenotare
          </button>
          <button
              class="primary-action"
              type="submit"
              :disabled="bookingLoading || !isAuthenticated"
          >
            {{ bookingLoading ? 'Invio...' : 'Invia richiesta' }}
          </button>
        </div>

        <p v-if="bookingMessage" class="booking-message" :class="bookingMessageType">
          {{ bookingMessage }}
        </p>
      </form>
    </section>

    <section class="indirizzo">
      <h2 class="section-title">Indirizzo</h2>
      <p>
        Via Paquala 4A<br>
        40026 Imola (BO)<br>
        Bologna
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { ApiError, apiFetch, type AvailabilitySlot, type Booking, type Service } from '@/lib/api'
import { useAuth } from '@/state_stores/auth'

const { token, isAuthenticated, initializeAuth, openAuthDialog } = useAuth()

const services = ref<Service[]>([])
const slots = ref<AvailabilitySlot[]>([])
const servicesLoading = ref(false)
const slotsLoading = ref(false)
const bookingLoading = ref(false)
const bookingMessage = ref('')
const bookingMessageType = ref<'success' | 'error'>('success')

const bookingForm = reactive({
  slug: '',
  date: '',
  startTime: '',
  note: ''
})

const tomorrow = computed(() => {
  const date = new Date()
  date.setDate(date.getDate() + 1)

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
})

const slotPlaceholder = computed(() => {
  if (slotsLoading.value) return 'Caricamento disponibilita...'
  if (!bookingForm.slug || !bookingForm.date) return 'Seleziona servizio e giorno'
  if (slots.value.length === 0) return 'Nessuno slot disponibile'
  return 'Seleziona un orario'
})

function setBookingMessage(message: string, type: 'success' | 'error') {
  bookingMessage.value = message
  bookingMessageType.value = type
}

async function loadServices() {
  servicesLoading.value = true

  try {
    const data = await apiFetch<{ services: Service[] }>('/services')
    services.value = data.services
  } catch (error) {
    setBookingMessage(
        error instanceof ApiError ? error.message : 'Impossibile caricare i servizi',
        'error',
    )
  } finally {
    servicesLoading.value = false
  }
}

async function loadSlots() {
  bookingForm.startTime = ''
  slots.value = []

  if (!bookingForm.slug || !bookingForm.date) return

  slotsLoading.value = true

  try {
    const query = new URLSearchParams({
      serviceSlug: bookingForm.slug,
      date: bookingForm.date,
    })
    const data = await apiFetch<{ availability: { slots: AvailabilitySlot[] } }>(
        `/availability/slots?${query.toString()}`
    )
    slots.value = data.availability.slots
  } catch (error) {
    setBookingMessage(
        error instanceof ApiError ? error.message : 'Impossibile caricare gli slot',
        'error',
    )
  } finally {
    slotsLoading.value = false
  }
}

async function submitBooking() {
  if (!isAuthenticated.value) {
    openAuthDialog()
    return
  }

  bookingLoading.value = true
  bookingMessage.value = ''

  try {
    await apiFetch<{ booking: Booking }>('/bookings', {
      method: 'POST',
      token: token.value,
      body: JSON.stringify({
        serviceSlug: bookingForm.slug,
        date: bookingForm.date,
        startTime: bookingForm.startTime,
        note: bookingForm.note || null,
      }),
    })

    setBookingMessage('Richiesta inviata. La prenotazione è in attesa di conferma.', 'success')
    bookingForm.startTime = ''
    bookingForm.note = ''
    await loadSlots()
  } catch (error) {
    setBookingMessage(error instanceof ApiError ? error.message : 'L\'invio della richiesta non è riuscito', 'error')
  } finally {
    bookingLoading.value = false
  }
}

watch(
    () => [bookingForm.slug, bookingForm.date],
    () => {loadSlots()}
)

onMounted(() => {
  initializeAuth()
  loadServices()
})
</script>

<style scoped>
:root {
  --max-width: 1100px;
  --brand: #b85a8a;
  --text: #111;
  --muted: #444;
  --radius: 12px;
}

.contatti-page {
  width: 100%;
  padding: 24px 16px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.info-top {
  text-align: center;
  max-width: var(--max-width);
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  gap: 32px;
  flex-wrap: wrap;
}

.orari,
.contatti {
  flex: 1;
  min-width: 260px;
}

.section-title {
  margin-bottom: 12px;
  font-size: 22px;
  font-weight: 700;
  color: var(--brand);
}

.orari-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.orari-list li {
  margin-bottom: 6px;
  color: var(--muted);
}

.booking-section {
  width: min(100%, 900px);
  margin: 0 auto;
  padding: 28px 24px;
  box-sizing: border-box;
  border: 1px solid rgba(184, 90, 138, 0.12);
  border-radius: var(--radius);
  background: #fff8fb;
  box-shadow: 0 6px 18px rgba(17, 17, 17, 0.06);
}

.booking-copy {
  max-width: 640px;
  margin: 0 auto 20px;
  text-align: center;
}

.booking-intro {
  margin: 0;
  color: var(--muted);
  line-height: 1.6;
}

.booking-form {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 7px;
  color: var(--text);
  font-weight: 650;
}

.form-field-wide {
  grid-column: 1 / -1;
}

.form-field input,
.form-field select,
.form-field textarea {
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border: 1px solid rgba(0,0,0,0.16);
  border-radius: 8px;
  box-sizing: border-box;
  background: #fff;
  color: #222;
  font: inherit;
}

.form-field textarea {
  min-height: 120px;
  resize: none;
}

.booking-actions {
  grid-column: 1 / -1;
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.primary-action,
.secondary-action {
  min-height: 44px;
  padding: 0 18px;
  border-radius: 8px;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.primary-action {
  border: 0;
  background: #8b3f63;
  color: #fff;
}

.primary-action:disabled {
  opacity: .55;
  cursor: not-allowed;
}

.secondary-action {
  border: 1px solid rgba(139,63,99,0.28);
  background: #fff;
  color: #8b3f63;
}

.booking-message {
  grid-column: 1 / -1;
  margin: 0;
  text-align: center;
  font-weight: 700;
}

.booking-message.success {
  color: #1f6f43;
}

.booking-message.error {
  color: #a32626;
}

.indirizzo {
  text-align: center;
  color: var(--muted);
  font-size: 16px;
  line-height: 1.6;
}

@media (max-width: 760px) {
  .booking-form {
    grid-template-columns: 1fr;
  }

  .booking-section {
    padding: 24px 16px;
  }
}
</style>