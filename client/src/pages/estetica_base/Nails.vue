<template>
  <ServicePage
      category="Estetica di base"
      name="Nails"
      slug="nails"
      lead="Scopri i nostri trattamenti e design personalizzati"
      :hero-image="heroImage"
      hero-alt="Mani curate con smalto elegante"
      :gallery="gallery"
  >
    <template #default="{ setDescriptionAvailable }">
      <ServiceDescription slug="nails" @loaded="setDescriptionAvailable" />
    </template>
  </ServicePage>
</template>

<script setup lang="ts">
import ServicePage, { type GalleryItem } from '@/components/ServicePage.vue'
import ServiceDescription from '@/components/ServiceDescription.vue'
import heroImage from '@/assets/nails/Lampada.png'
import NailsImg1 from '@/assets/nails/Nails1.jpeg'
import NailsImg2 from '@/assets/nails/Nails2.jpeg'
import NailsImg3 from '@/assets/nails/Nails3.jpeg'

const gallery: GalleryItem[] = [
  { src: NailsImg1, alt: 'Creazione unghie 1' },
  { src: NailsImg2, alt: 'Creazione unghie 2' },
  { src: NailsImg3, alt: 'Creazione unghie 3' }
]
</script>