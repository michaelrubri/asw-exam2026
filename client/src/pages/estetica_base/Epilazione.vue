<template>
  <ServicePage
      category="Estetica di base"
      name="Epilazione"
      slug="epilazione"
      lead="Scopri un'esperienza delicata e impeccabile"
      :hero-image="heroImage"
      hero-alt="Procedura epilazione"
      :gallery="gallery"
  >
    <template #default="{ setDescriptionAvailable }">
      <ServiceDescription slug="epilazione" @loaded="setDescriptionAvailable" />
    </template>
  </ServicePage>
</template>

<script setup lang="ts">
import ServicePage, { type GalleryItem } from '@/components/ServicePage.vue'
import ServiceDescription from '@/components/ServiceDescription.vue'
import heroImage from '@/assets/epilazione/EpilazioneIntro.jpg'
import Epilazione1 from '@/assets/epilazione/Epilazione1.jpeg'
import Epilazione2 from '@/assets/epilazione/Epilazione2.jpeg'
import Epilazione3 from '@/assets/epilazione/Epilazione3.jpeg'
import Epilazione4 from '@/assets/epilazione/Epilazione4.jpeg'

const gallery: GalleryItem[] = [
  { src: Epilazione1, alt: 'Epilazione 1' },
  { src: Epilazione2, alt: 'Epilazione 2' },
  { src: Epilazione3, alt: 'Epilazione 3' },
  { src: Epilazione4, alt: 'Epilazione 4' }
]
</script>