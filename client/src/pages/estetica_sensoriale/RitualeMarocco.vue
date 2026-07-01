<template>
  <ServicePage
      category="Estetica Sensoriale"
      name="Rituale Marocco"
      slug="rituale-marocco"
      lead="Scopri il nostro percorso personalizzato"
      :hero-image="heroImage"
      hero-alt="Rituale marocco"
      :gallery="gallery"
  >
    <template #default="{ setDescriptionAvailable }">
      <ServiceDescription slug="rituale-marocco" @loaded="setDescriptionAvailable" />
    </template>
  </ServicePage>
</template>

<script setup lang="ts">
import ServicePage, { type GalleryItem } from '@/components/ServicePage.vue'
import ServiceDescription from '@/components/ServiceDescription.vue'
import heroImage from '@/assets/estetica_sensoriale/marocco/MaroccoIntro.jpg'
import RitualeMaroccoImg1 from '@/assets/estetica_sensoriale/marocco/Marocco1.jpeg'
import RitualeMaroccoImg2 from '@/assets/estetica_sensoriale/marocco/Marocco2.jpeg'
import RitualeMaroccoImg3 from '@/assets/estetica_sensoriale/marocco/Marocco3.jpeg'

const gallery: GalleryItem[] = [
  { src: RitualeMaroccoImg1, alt: 'Percorso 1' },
  { src: RitualeMaroccoImg2, alt: 'Percorso 2' },
  { src: RitualeMaroccoImg3, alt: 'Percorso 3' }
]
</script>