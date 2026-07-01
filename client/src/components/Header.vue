<template>
  <header class="top-header">
    <div class="container">
      <div class="left-contacts">
        <a :href="telLink" class="contact-item">
          <Phone class="icon"/>
          <span class="contact-text">{{ phone }}</span>
        </a>

        <a :href="mailtoLink" class="contact-item">
          <Mail class="icon"/>
          <span class="contact-text">{{ email }}</span>
        </a>

        <a :href="whatsappLink" class="contact-item" target="_blank" rel="noopener">
          <MessageCircle class="icon"/>
          <span class="contact-text">WhatsApp</span>
        </a>
      </div>

      <div class="right-social">
        <a :href="instagramUrl" class="social-link" target="_blank" rel="noopener">
          <Instagram class="social-icon"/>
        </a>

        <a :href="facebookUrl" class="social-link" target="_blank" rel="noopener">
          <Facebook class="social-icon"/>
        </a>

        <button
            v-if="!isAuthenticated"
            class="auth-button"
            type="button"
            @click="openAuthDialog"
        >
          <UserRound class="auth-icon"/>
          <span>Accedi</span>
        </button>

        <div v-else class="user-menu">
          <span class="user-name">{{ user?.name }}</span>
          <button class="logout-button" type="button" @click="logout">
            <LogOut class="auth-icon"/>
          </button>
        </div>
      </div>
    </div>

    <div
        v-if="authDialogOpen"
        class="auth-backdrop"
        @click.self="closeAuthDialog"
    >
      <form class="auth-modal" @submit.prevent="submitAuth">
        <div class="auth-modal-header">
          <h2>{{ authMode === 'login' ? 'Accedi' : 'Registrati' }}</h2>
          <button class="modal-close" type="button" @click="closeAuthDialog">
            &times;
          </button>
        </div>

        <label v-if="authMode === 'register'" class="field">
          <span>Nome</span>
          <input
              v-model="authForm.name"
              type="text"
              autocomplete="name"
              required
              minlength="2"
          >
        </label>

        <label class="field">
          <span>Email</span>
          <input
              v-model="authForm.email"
              type="email"
              autocomplete="email"
              required
          >
        </label>

        <label class="field">
          <span>Password</span>
          <input
              v-model="authForm.password"
              type="password"
              autocomplete="current-password"
              required
              minlength="8"
          >
        </label>

        <p v-if="authError" class="auth-error">{{ authError }}</p>

        <button class="submit-auth" type="submit" :disabled="authLoading">
          {{ authLoading ? 'Attendi...' : (authMode === 'login' ? 'Accedi' : 'Crea account') }}
        </button>

        <button class="switch-auth" type="button" @click="switchAuthMode">
          {{ authMode === 'login' ? 'Non hai un account? Registrati' : 'Hai già un account? Accedi' }}
        </button>
      </form>
    </div>
  </header>
</template>

<script lang="ts" setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { Phone, Mail, MessageCircle, Instagram, Facebook, UserRound, LogOut } from 'lucide-vue-next'
import { ApiError } from '@/lib/api'
import { useAuth } from '@/state_stores/auth'

const telAreaCode = '+39'
const phone = '3299780211'
const email = 'michael.rubri@gmail.com'
const whatsappNumber = '3299780211'
const instagramUrl = 'https://www.instagram.com/'
const facebookUrl = 'https://www.facebook.com/'
const telLink = computed(() => `tel:${telAreaCode}${phone.replace(/\s+/g, '')}`)
const mailtoLink = `mailto:${email}`
const whatsappLink = computed(() => {
  const numberFormatted = `${telAreaCode}${whatsappNumber}`.replace(/\D/g, '')
  const text = encodeURIComponent('Ciao, vorrei informazioni sui servizi.')
  return `https://wa.me/${numberFormatted}?text=${text}`
})

const {
  user,
  isAuthenticated,
  authDialogOpen,
  initializeAuth,
  login,
  register,
  logout,
  openAuthDialog,
  closeAuthDialog
} = useAuth()

const authMode = ref<'login' | 'register'>('login')
const authLoading = ref(false)
const authError = ref('')
const authForm = reactive({
  name: '',
  email: '',
  password: ''
})

function switchAuthMode() {
  authMode.value = authMode.value === 'login' ? 'register' : 'login'
  authError.value = ''
}

async function submitAuth() {
  authLoading.value = true
  authError.value = ''

  try {
    if (authMode.value === 'login') {
      await login({
        email: authForm.email,
        password: authForm.password
      })
    } else {
      await register({
        name: authForm.name,
        email: authForm.email,
        password: authForm.password
      })
    }

    authForm.name = ''
    authForm.email = ''
    authForm.password = ''
  } catch (error) {
    authError.value = error instanceof ApiError
        ? error.message
        : 'Operazione non riuscita'
  } finally {
    authLoading.value = false
  }
}

onMounted(() => {
  initializeAuth()
})
</script>

<style scoped>
.top-header {
  border-bottom: 1px solid rgba(0,0,0,0.06);
  /*background-color: #BD7599;*/
  /*background-color: #C388A6;*/
  /*background-color: #C99CB3;*/
  background-color: #D1ADBF;
  /*background-color: #E1D0D9;*/
  font-size: 16px;
  font-weight: 600;
}

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 8px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.left-contacts {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  color: white;
}

.contact-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  padding: 6px 8px;
  border-radius: 6px;
  transition: background .15s ease, color .15s ease;
}

.contact-item:hover,
.contact-item:focus {
  background: rgba(0,0,0,0.08);
  transform: translateY(-1px);
  outline: none;
}

.icon {
  width: 18px;
  height: 18px;
  color: white;
  flex-shrink: 0;
}

.contact-text {
  line-height: 1;
  white-space: nowrap;
}

/* Social */
.right-social {
  display: flex;
  align-items: center;
  gap: 10px;
}

.social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  color: #222;
  text-decoration: none;
  transition: background .15s ease, color .15s ease, transform .08s ease;
}

.social-link:hover,
.social-link:focus {
  background: rgba(0,0,0,0.08);
  transform: translateY(-1px);
  outline: none;
}

.social-icon {
  width: 18px;
  height: 18px;
  color: white;
}

.auth-button,
.logout-button {
  border: 0;
  cursor: pointer;
  color: white;
  background: rgba(255,255,255,0.18);
  transition: background .15s ease, transform .08s ease;
}

.auth-button {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 36px;
  padding: 0 12px;
  border-radius: 8px;
  font: inherit;
}

.auth-button:hover,
.auth-button:focus,
.logout-button:hover,
.logout-button:focus {
  background: rgba(0,0,0,0.08);
  transform: translateY(-1px);
  outline: none;
}

.auth-icon {
  width: 18px;
  height: 18px;
}

.user-menu {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: white;
}

.user-name {
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.logout-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
}

.auth-backdrop {
  position: fixed;
  inset: 0;
  z-index: 3000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  background: rgba(0,0,0,0.44);
}

.auth-modal {
  width: min(420px, 100%);
  padding: 22px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 18px 60px rgba(0,0,0,0.24);
  color: #222;
}

.auth-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.auth-modal h2 {
  margin: 0;
  font-size: 24px;
  color: #8b3f63;
}

.modal-close {
  border: 0;
  background: transparent;
  cursor: pointer;
  font-size: 28px;
  line-height: 1;
  color: #444;
}

.field {
  display: block;
  margin-bottom: 12px;
  font-weight: 600;
}

.field span {
  display: block;
  margin-bottom: 6px;
}

.field input {
  width: 100%;
  min-height: 42px;
  padding: 9px 10px;
  border: 1px solid rgba(0,0,0,0.16);
  border-radius: 8px;
  box-sizing: border-box;
  font: inherit;
}

.auth-error {
  margin: 6px 0 12px;
  color: #a32626;
  font-weight: 600;
}

.submit-auth,
.switch-auth {
  width: 100%;
  min-height: 42px;
  border-radius: 8px;
  font: inherit;
  cursor: pointer;
}

.submit-auth {
  border: 0;
  background: #8b3f63;
  color: #fff;
  font-weight: 700;
}

.submit-auth:disabled {
  opacity: .7;
  cursor: wait;
}

.switch-auth {
  margin-top: 10px;
  border: 0;
  background: transparent;
  color: #8b3f63;
  font-weight: 600;
}

@media (max-width: 640px) {
  .contact-text {
    display: none;
  }
  .container {
    padding: 8px 12px;
    align-items: flex-start;
    gap: 12px;
  }

  .right-social {
    flex-wrap: wrap;
    justify-content: flex-end;
  }

  .auth-button span,
  .user-name {
    display: none;
  }
}
</style>