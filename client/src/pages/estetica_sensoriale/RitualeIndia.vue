<template>
  <ServicePage
      category="Estetica Sensoriale"
      name="Rituale India"
      slug="rituale-india"
      lead="Scopri il nostro percorso personalizzato"
      :hero-image="heroImage"
      hero-alt="Rituale india"
      :gallery="gallery"
  >
    <template #default="{ setDescriptionAvailable }">
      <ServiceDescription slug="rituale-india" @loaded="setDescriptionAvailable" />
    </template>
  </ServicePage>
</template>

<script setup lang="ts">
import ServicePage, { type GalleryItem } from '@/components/ServicePage.vue'
import ServiceDescription from '@/components/ServiceDescription.vue'
import heroImage from '@/assets/estetica_sensoriale/india/IndiaIntro.jpg'
import RitualeIndiaImg1 from '@/assets/estetica_sensoriale/india/India1.jpeg'
import RitualeIndiaImg2 from '@/assets/estetica_sensoriale/india/India2.jpeg'
import RitualeIndiaImg3 from '@/assets/estetica_sensoriale/india/India3.jpeg'

const gallery: GalleryItem[] = [
  { src: RitualeIndiaImg1, alt: 'Percorso 1' },
  { src: RitualeIndiaImg2, alt: 'Percorso 2' },
  { src: RitualeIndiaImg3, alt: 'Percorso 3' }
]
</script>