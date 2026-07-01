<template>
  <ServicePage
      category="Estetica Sensoriale"
      name="Rituale Himalaya"
      slug="rituale-himalaya"
      lead="Scopri il nostro percorso personalizzato"
      :hero-image="heroImage"
      hero-alt="Rituale himalaya"
      :gallery="gallery"
  >
    <template #default="{ setDescriptionAvailable }">
      <ServiceDescription slug="rituale-himalaya" @loaded="setDescriptionAvailable" />
    </template>
  </ServicePage>
</template>

<script setup lang="ts">
import ServicePage, { type GalleryItem } from '@/components/ServicePage.vue'
import ServiceDescription from '@/components/ServiceDescription.vue'
import heroImage from '@/assets/estetica_sensoriale/himalaya/HimalayaIntro.jpeg'
import RitualeHimalayaImg1 from '@/assets/estetica_sensoriale/himalaya/Himalaya1.jpeg'
import RitualeHimalayaImg2 from '@/assets/estetica_sensoriale/himalaya/Himalaya2.jpeg'
import RitualeHimalayaImg3 from '@/assets/estetica_sensoriale/himalaya/Himalaya3.jpeg'

const gallery: GalleryItem[] = [
  { src: RitualeHimalayaImg1, alt: 'Percorso 1' },
  { src: RitualeHimalayaImg2, alt: 'Percorso 2' },
  { src: RitualeHimalayaImg3, alt: 'Percorso 3' }
]
</script>