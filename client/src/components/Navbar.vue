<template>
  <nav class="navbar">
    <div class="nav-container">
      <router-link to="/" class="logo-link">
        <img :src="logo" alt="Logo centro estetico" class="logo" />
      </router-link>

      <ul class="nav-links">
        <li>
          <router-link to="/beauty-center" class="nav-item">Beauty Boutique</router-link>
        </li>

        <li class="nav-item-dropdown" @mouseleave="closeDropdown">
          <button
              class="nav-item nav-button"
              @click="toggleDropdown"
              ref="toggleBtn"
          >
            Servizi
            <span class="arrow">▾</span>
          </button>

          <ul
              v-if="isOpen"
              class="dropdown"
              ref="dropdown"
          >
            <li>
              <router-link to="/servizi/estetica-sensoriale" class="dropdown-item" @click="closeDropdown">Estetica Sensoriale</router-link>
            </li>
            <li>
              <router-link to="/servizi/estetica-avanzata" class="dropdown-item" @click="closeDropdown">Estetica Avanzata</router-link>
            </li>
            <li v-for="service in baseServices" :key="service.slug">
              <router-link :to="service.to" class="dropdown-item" @click="closeDropdown">
                {{ displayName(service) }}
              </router-link>
            </li>
          </ul>
        </li>

        <li>
          <router-link to="/contatti" class="nav-item">Contatti</router-link>
        </li>
        <li v-if="isAuthenticated && !isAdmin">
          <router-link to="/mie-prenotazioni" class="nav-item customer-link">Le mie prenotazioni</router-link>
        </li>
        <li v-if="isAuthenticated && isAdmin" class="nav-item-dropdown" @mouseleave="closeAdminDropdown">
          <button
              class="nav-item nav-button admin-link"
              @click="toggleAdminDropdown"
              ref="adminToggleBtn"
          >
            Admin
            <span class="arrow">▾</span>
          </button>

          <ul
              v-if="adminOpen"
              class="dropdown"
              ref="adminDropdown"
          >
            <li>
              <router-link to="/admin/prenotazioni" class="dropdown-item" @click="closeAdminDropdown">Prenotazioni</router-link>
            </li>
            <li>
              <router-link to="/admin/servizi" class="dropdown-item" @click="closeAdminDropdown">Servizi</router-link>
            </li>
          </ul>
        </li>
      </ul>

      <button class="mobile-toggle" @click="mobileOpen = !mobileOpen">
        <span v-if="!mobileOpen">☰</span>
        <span v-else>✕</span>
      </button>
    </div>

    <div v-if="mobileOpen" class="mobile-menu">
      <router-link to="/beauty-center" class="mobile-link" @click="mobileOpen = false">Beauty Boutique</router-link>

      <details class="mobile-details">
        <summary>Servizi</summary>
        <router-link to="/servizi/estetica-sensoriale" class="mobile-sublink" @click="mobileOpen = false">Estetica Sensoriale</router-link>
        <router-link to="/servizi/estetica-avanzata" class="mobile-sublink" @click="mobileOpen = false">Estetica Avanzata</router-link>
        <router-link
            v-for="service in baseServices"
            :key="service.slug"
            :to="service.to"
            class="mobile-sublink"
            @click="mobileOpen = false"
        >
          {{ displayName(service) }}
        </router-link>
      </details>

      <router-link to="/contatti" class="mobile-link" @click="mobileOpen = false">Contatti</router-link>
      <router-link v-if="isAuthenticated && !isAdmin" to="/mie-prenotazioni" class="mobile-link" @click="mobileOpen = false">Le mie prenotazioni</router-link>
      <details v-if="isAdmin" class="mobile-details">
        <summary>Admin</summary>
        <router-link to="/admin/prenotazioni" class="mobile-sublink" @click="mobileOpen = false">Prenotazioni</router-link>
        <router-link to="/admin/servizi" class="mobile-sublink" @click="mobileOpen = false">Servizi</router-link>
      </details>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import logoSrc from '@/assets/logo.jpeg'
import { apiFetch, type Service } from '@/lib/api'
import { useAuth } from '@/state_stores/auth'

const logo = logoSrc as string
const { isAuthenticated, isAdmin, initializeAuth } = useAuth()
const baseServices = [
  { slug: 'nails', fallbackLabel: 'Nails', to: '/servizi/nails' },
  { slug: 'epilazione', fallbackLabel: 'Epilazione', to: '/servizi/epilazione' },
  { slug: 'massaggi', fallbackLabel: 'Massaggi', to: '/servizi/massaggi' },
  { slug: 'laminazione', fallbackLabel: 'Laminazione', to: '/servizi/laminazione' },
  { slug: 'makeup', fallbackLabel: 'MakeUp', to: '/servizi/makeup' }
]
const isOpen = ref(false)
const adminOpen = ref(false)
const mobileOpen = ref(false)
const servicesNames = ref<Record<string, string>>({})
const dropdown = ref<HTMLElement | null>(null)
const toggleBtn = ref<HTMLElement | null>(null)
const adminDropdown = ref<HTMLElement | null>(null)
const adminToggleBtn = ref<HTMLElement | null>(null)

function toggleDropdown() {
  isOpen.value = !isOpen.value
}

function closeDropdown() {
  isOpen.value = false
}

function toggleAdminDropdown() {
  adminOpen.value = !adminOpen.value
}

function closeAdminDropdown() {
  adminOpen.value = false
}

function onClickOutside(e: MouseEvent) {
  const target = e.target as Node
  if (
      dropdown.value
      && toggleBtn.value
      && !dropdown.value.contains(target)
      && !toggleBtn.value.contains(target)
  ) {
    isOpen.value = false
  }
  if (
      adminDropdown.value
      && adminToggleBtn.value
      && !adminDropdown.value.contains(target)
      && !adminToggleBtn.value.contains(target)
  ) {
    adminOpen.value = false
  }
}

async function loadServiceNames() {
  try {
    const data = await apiFetch<{ services: Service[] }>('/services')
    servicesNames.value = Object.fromEntries(
        data.services.map((service) => [service.slug, service.name])
    )
  } catch {
    servicesNames.value = {}
  }
}

function displayName(service: { slug: string; fallbackLabel: string }) {
  return servicesNames.value[service.slug] ?? service.fallbackLabel
}

onMounted(() => {
  initializeAuth()
  loadServiceNames()
  document.addEventListener('click', onClickOutside)
  window.addEventListener('services-updated', loadServiceNames)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onClickOutside)
  window.removeEventListener('services-updated', loadServiceNames)
})
</script>

<style scoped>
.navbar {
  background:#fff;
  border-bottom:1px solid rgba(0,0,0,0.06);
}

.nav-container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: space-between;
}

.logo-link {
  display: flex;
  align-items: center;
  text-decoration: none;
}

.logo {
  height: 120px;
  width: auto;
  max-width: 220px;
  display: block;
  object-fit: contain;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 12px;
  align-items: center;
  margin: 0;
  padding: 0;
}

.nav-item {
  color:#222;
  text-decoration:none;
  padding:8px 10px;
  border-radius:6px;
  transition:background .12s ease;
  background:none;
  border:0;
}

.nav-item:hover,
.nav-item:focus {
  background:rgba(0,0,0,0.04);
  outline:none;
}

.admin-link {
  color: #8b3f63;
  font-weight: 700;
}

.customer-link {
  color: #8b3f63;
}

.nav-item-dropdown {
  position:relative;
}

.nav-button {
  background: none;
  border: none;
  cursor: pointer;
  color: #222;
  padding: 8px 10px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font: inherit;
}

.nav-button::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -20px;
  height: 20px;
  background: transparent;
  pointer-events: auto;
}

.arrow {
  font-size: 12px;
  opacity: 0.8;
}

.dropdown {
  position:absolute;
  right: 0;
  top: calc(100% + 8px);
  background:#fff;
  border:1px solid rgba(0,0,0,0.08);
  box-shadow:0 6px 18px rgba(0,0,0,0.06);
  border-radius:8px;
  min-width:180px;
  padding:8px 6px;
  z-index:40;
}

.dropdown-item {
  display:block;
  padding:8px 12px;
  color:#222;
  text-decoration:none;
  border-radius:6px;
}

.dropdown-item:hover,
.dropdown-item:focus {
  background:rgba(0,0,0,0.04);
  outline:none;
}

.mobile-toggle {
  display:none;
  background:none;
  border:none;
  font-size:20px;
  cursor:pointer;
}

.mobile-menu {
  display:none;
  max-width:1100px;
  margin:0 auto;
  padding:8px 16px 16px;
  border-top:1px solid rgba(0,0,0,0.04);
}

.mobile-link,
.mobile-sublink {
  display:block;
  padding:10px 0;
  color:#222;
  text-decoration:none;
}

@media (max-width:880px) {
  .nav-links {
    display:none;
  }

  .logo {
    height: 56px;
    max-width: 160px;
  }

  .mobile-toggle {
    display:inline-flex;
    align-items:center;
    gap:6px;
  }

  .mobile-menu {
    display:block;
  }
}
</style>