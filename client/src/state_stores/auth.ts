import { computed, ref } from 'vue'
import { apiFetch, type AuthResponse, type AuthUser } from '@/lib/api'
import { connect, disconnect } from './socket'

const storageKey = 'beauty-boutique-auth'

const token = ref<string | null>(null)
const user = ref<AuthUser | null>(null)
const authDialogOpen = ref(false)
const authInitialized = ref(false)

function saveAuth(auth: AuthResponse) {
  localStorage.setItem(storageKey, JSON.stringify(auth))
}

function clearAuth() {
  localStorage.removeItem(storageKey)
}

function setAuth(auth: AuthResponse) {
  token.value = auth.token
  user.value = auth.user
  saveAuth(auth)
  connect(auth.token)
}

export function useAuth() {
  const isAuthenticated = computed(() => Boolean(token.value && user.value))
  const isAdmin = computed(() => user.value?.role === 'admin')

  function initializeAuth() {
    if (authInitialized.value) return

    authInitialized.value = true
    const rawKey = localStorage.getItem(storageKey)
    if (!rawKey) return

    try {
      const parsedKey = JSON.parse(rawKey) as AuthResponse
      token.value = parsedKey.token
      user.value = parsedKey.user
      connect(parsedKey.token)
    } catch {
      clearAuth()
    }
  }

  async function register(payload: { name: string; email: string; password: string }) {
    const auth = await apiFetch<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload)
    })
    setAuth(auth)
    authDialogOpen.value = false
  }

  async function login(payload: { email: string; password: string }) {
    const auth = await apiFetch<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload)
    })
    setAuth(auth)
    authDialogOpen.value = false
  }

  function logout() {
    disconnect()
    token.value = null
    user.value = null
    clearAuth()
  }

  function openAuthDialog() {
    authDialogOpen.value = true
  }

  function closeAuthDialog() {
    authDialogOpen.value = false
  }

  return {
    token,
    user,
    isAuthenticated,
    isAdmin,
    authDialogOpen,
    initializeAuth,
    register,
    login,
    logout,
    openAuthDialog,
    closeAuthDialog
  }
}