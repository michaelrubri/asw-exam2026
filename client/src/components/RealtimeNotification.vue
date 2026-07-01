<template>
  <Transition name="notification">
    <div
      v-if="notificationMessage"
      class="realtime-notification"
      :class="notificationType"
    >
      <span>{{ notificationMessage }}</span>
      <button type="button" title="Chiudi" @click="clearNotification">
        <X :size="18" />
      </button>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { X } from 'lucide-vue-next'
import { useSocket } from '@/state_stores/socket'

const { notificationMessage, notificationType, clearNotification } = useSocket()
</script>

<style scoped>
.realtime-notification {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 3000;
  display: flex;
  align-items: center;
  gap: 16px;
  width: min(380px, calc(100vw - 32px));
  padding: 14px 16px;
  box-sizing: border-box;
  border: 1px solid transparent;
  border-radius: 8px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16);
  font-weight: 700;
}

.realtime-notification.success {
  border-color: #abd7be;
  background: #e6f5ed;
  color: #175b37;
}

.realtime-notification.error {
  border-color: #e7b5b5;
  background: #fbeaea;
  color: #8e2525;
}

.realtime-notification span {
  flex: 1;
}

.realtime-notification button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  flex: 0 0 32px;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.notification-enter-active,
.notification-leave-active {
  transition: opacity .2s ease, transform .2s ease;
}

.notification-enter-from,
.notification-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 520px) {
  .realtime-notification {
    top: 12px;
    right: 16px;
  }
}
</style>