<template>
  <div v-if="description" v-text="description"></div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { apiFetch, type Service } from '@/lib/api'

const props = defineProps<{
  slug: string
}>()

const emit = defineEmits<{
  loaded: [hasDescription: boolean]
}>()

const description = ref('')

async function loadDescription() {
  try {
    const data = await apiFetch<{ service: Service }>(`/services/page/${props.slug}`)
    description.value = data.service.description
    emit('loaded', description.value.trim().length > 0)
  } catch {
    description.value = ''
    emit('loaded', false)
  }
}

onMounted(() => { loadDescription() })
</script>