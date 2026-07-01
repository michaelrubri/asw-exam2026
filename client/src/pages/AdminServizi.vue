<template>
  <div class="admin-services-page">
    <section class="page-header">
      <div>
        <p class="title">Area admin</p>
        <h1>Gestione servizi</h1>
      </div>
      <button class="refresh-button" type="button" :disabled="loading" @click="loadServices">
        Aggiorna
      </button>
    </section>

    <section v-if="!isAuthenticated" class="state-panel">
      <h2>Accesso richiesto</h2>
      <p>Accedi con un account amministratore per modificare i servizi.</p>
      <button type="button" class="primary-action" @click="openAuthDialog">Accedi</button>
    </section>

    <section v-else-if="!isAdmin" class="state-panel">
      <h2>Permesso non disponibile</h2>
      <p>Questa pagina è riservata agli amministratori.</p>
    </section>

    <section v-else class="services-panel">
      <p v-if="message" class="message" :class="messageType">{{ message }}</p>

      <div v-if="loading" class="state-panel compact">
        <p>Caricamento servizi...</p>
      </div>

      <div v-else-if="services.length === 0" class="state-panel compact">
        <p>Nessun servizio disponibile.</p>
      </div>

      <div v-else class="services-list">
        <article v-for="service in services" :key="service.id" class="service-card">
          <header class="service-card-header">
            <label class="active-toggle">
              <input v-model="service.active" type="checkbox" />
              <span>{{ service.active ? 'Visibile' : 'Nascosto' }}</span>
            </label>
          </header>

          <label class="field full">
            <span>Titolo</span>
            <input v-model.trim="service.name" type="text" maxlength="40" />
          </label>

          <label class="field full">
            <span>Categoria</span>
            <select v-model="service.category">
              <option v-for="category in serviceCategories" :key="category.value" :value="category.value">
                {{ category.label }}
              </option>
            </select>
          </label>

          <label class="field full">
            <span>Introduzione</span>
            <textarea v-model.trim="service.lead" class="lead-input" rows="2" maxlength="120"></textarea>
          </label>

          <label class="field full">
            <span>Descrizione</span>
            <textarea v-model.trim="service.description" rows="6" maxlength="1200"></textarea>
          </label>

          <div class="field-grid">
            <label class="field">
              <span>Durata in minuti</span>
              <input v-model.number="service.durationInMinutes" type="number" min="15" max="120" step="15" />
            </label>

            <label class="field">
              <span>Prezzo in euro</span>
              <input v-model="service.price" type="number" min="0" step="5" placeholder="Non indicato" />
            </label>
          </div>

          <footer class="service-actions">
            <button
                class="save-button"
                type="button"
                :disabled="savingId === service.id"
                @click="saveService(service)"
            >
              Salva
            </button>
          </footer>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ApiError, apiFetch, type Service } from '@/lib/api'
import { useAuth } from '@/state_stores/auth'

type ServiceForm = Omit<Service, 'price'> & {
  price: number | string
}

const { token, isAuthenticated, isAdmin, initializeAuth, openAuthDialog } = useAuth()
const services = ref<ServiceForm[]>([])
const loading = ref(false)
const savingId = ref<string | null>(null)
const message = ref('')
const messageType = ref<'success' | 'error'>('success')

const serviceCategories = [
  { value: 'estetica_base', label: 'Estetica base' },
  { value: 'estetica_sensoriale', label: 'Estetica sensoriale' },
  { value: 'estetica_avanzata', label: 'Estetica avanzata' }
]

function setMessage(text: string, type: 'success' | 'error') {
  message.value = text
  messageType.value = type
}

function toForm(service: Service): ServiceForm {
  return {
    ...service,
    price: service.price === null ? '' : String(service.price)
  }
}

function normalizedPrice(value: string | number) {
  if (typeof value === 'string' && value.trim() === '') {
    return null
  }

  return Number(value)
}

async function loadServices() {
  if (!token.value || !isAdmin.value) return

  loading.value = true
  message.value = ''

  try {
    const data = await apiFetch<{ services: Service[] }>('/services/admin', { token: token.value })
    services.value = data.services.map(toForm)
  } catch (error) {
    setMessage(error instanceof ApiError ? error.message : 'Impossibile caricare i servizi', 'error')
  } finally {
    loading.value = false
  }
}

async function saveService(service: ServiceForm) {
  if (!token.value) return

  const price = normalizedPrice(service.price)

  if (service.name.trim().length < 2 || service.name.trim().length > 40) {
    setMessage('Il titolo deve contenere tra 2 e 40 caratteri.', 'error')
    return
  }

  if (service.lead.trim().length === 0 || service.lead.length > 120) {
    setMessage('L\'introduzione non puo essere vuota e non puo superare i 120 caratteri.', 'error')
    return
  }

  if (!Number.isInteger(service.durationInMinutes) || service.durationInMinutes < 15 || service.durationInMinutes > 120) {
    setMessage('La durata deve essere un numero intero tra 15 e 120 minuti.', 'error')
    return
  }

  if (price !== null && (!Number.isFinite(price) || price < 0)) {
    setMessage('Il prezzo deve essere un numero positivo.', 'error')
    return
  }

  if (!serviceCategories.some((category) => category.value === service.category)) {
    setMessage('Categoria del servizio non valida.', 'error')
    return
  }

  savingId.value = service.id
  message.value = ''

  try {
    const data = await apiFetch<{ service: Service }>(`/services/admin/${service.id}`, {
      method: 'PATCH',
      token: token.value,
      body: JSON.stringify({
        name: service.name,
        category: service.category,
        lead: service.lead,
        description: service.description,
        durationInMinutes: service.durationInMinutes,
        price: price,
        active: service.active
      }),
    })

    services.value = services.value.map((currentService) => (
      currentService.id === service.id ? toForm(data.service) : currentService
    ))
    window.dispatchEvent(new Event('services-updated'))
    setMessage('Servizio aggiornato.', 'success')
  } catch (error) {
    setMessage(error instanceof ApiError ? error.message : 'Aggiornamento non riuscito', 'error')
  } finally {
    savingId.value = null
  }
}

onMounted(() => {
  initializeAuth()
  loadServices()
})
</script>

<style scoped>
.admin-services-page {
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
.save-button {
  min-height: 40px;
  padding: 0 14px;
  border-radius: 8px;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  border: 0;
  background: #8b3f63;
  color: #fff;
}

.state-panel,
.services-panel {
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

.services-list {
  display: grid;
  gap: 16px;
}

.service-card {
  display: grid;
  gap: 16px;
  padding: 18px;
  border-radius: 8px;
  background: #fff;
  border: 1px solid rgba(0,0,0,0.08);
}

.service-card-header,
.service-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.active-toggle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #222;
  font-weight: 700;
}

.field-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.field {
  display: grid;
  gap: 6px;
  color: #333;
  font-weight: 700;
}

.field.full {
  width: 100%;
}

.field input,
.field select,
.field textarea {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid rgba(0,0,0,0.14);
  border-radius: 8px;
  padding: 10px 12px;
  font: inherit;
  color: #222;
  background: #fff;
}

.field textarea {
  min-height: 150px;
  resize: none;
}

.field textarea.lead-input {
  min-height: 80px;
}

button:disabled {
  opacity: .6;
  cursor: wait;
}

@media (max-width: 700px) {
  .page-header,
  .service-card-header,
  .service-actions {
    align-items: stretch;
    flex-direction: column;
  }

  .field-grid {
    grid-template-columns: 1fr;
  }
}
</style>