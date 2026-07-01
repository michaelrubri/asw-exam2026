<template>
  <ServicePage
      category="Estetica Sensoriale"
      name="Rituale Polinesia"
      slug="rituale-polinesia"
      lead="Scopri il nostro percorso personalizzato"
      :hero-image="heroImage"
      hero-alt="Rituale polinesia"
      :gallery="gallery"
  >
    <template #default="{ setDescriptionAvailable }">
      <ServiceDescription slug="rituale-polinesia" @loaded="setDescriptionAvailable" />
    </template>
  </ServicePage>
</template>

<script setup lang="ts">
import ServicePage, { type GalleryItem } from '@/components/ServicePage.vue'
import ServiceDescription from '@/components/ServiceDescription.vue'
import heroImage from '@/assets/estetica_sensoriale/polinesia/PolinesiaIntro2.jpg'
import RitualePolinesiaImg1 from '@/assets/estetica_sensoriale/polinesia/Polinesia1.jpeg'
import RitualePolinesiaImg2 from '@/assets/estetica_sensoriale/polinesia/Polinesia2.jpeg'
import RitualePolinesiaImg3 from '@/assets/estetica_sensoriale/polinesia/Polinesia3.jpeg'

const gallery: GalleryItem[] = [
  { src: RitualePolinesiaImg1, alt: 'Percorso 1' },
  { src: RitualePolinesiaImg2, alt: 'Percorso 2' },
  { src: RitualePolinesiaImg3, alt: 'Percorso 3' }
]
</script>