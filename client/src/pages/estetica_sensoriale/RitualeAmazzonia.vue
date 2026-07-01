<template>
  <ServicePage
      category="Estetica Sensoriale"
      name="Rituale Amazzonia"
      slug="rituale-amazzonia"
      lead="Scopri il nostro percorso personalizzato"
      :hero-image="heroImage"
      hero-alt="Rituale amazzonia"
      :gallery="gallery"
  >
    <template #default="{ setDescriptionAvailable }">
      <ServiceDescription slug="rituale-amazzonia" @loaded="setDescriptionAvailable" />
    </template>
  </ServicePage>
</template>

<script setup lang="ts">
import ServicePage, { type GalleryItem } from '@/components/ServicePage.vue'
import ServiceDescription from '@/components/ServiceDescription.vue'
import heroImage from '@/assets/estetica_sensoriale/amazzonia/AmazzoniaIntro.jpg'
import RitualeAmazzoniaImg1 from '@/assets/estetica_sensoriale/amazzonia/Amazzonia1.jpeg'
import RitualeAmazzoniaImg2 from '@/assets/estetica_sensoriale/amazzonia/Amazzonia2.jpeg'
import RitualeAmazzoniaImg3 from '@/assets/estetica_sensoriale/amazzonia/Amazzonia3.jpeg'
import RitualeAmazzoniaImg4 from '@/assets/estetica_sensoriale/amazzonia/Amazzonia4.jpeg'

const gallery: GalleryItem[] = [
  { src: RitualeAmazzoniaImg1, alt: 'Percorso 1' },
  { src: RitualeAmazzoniaImg2, alt: 'Percorso 2' },
  { src: RitualeAmazzoniaImg3, alt: 'Percorso 3' },
  { src: RitualeAmazzoniaImg4, alt: 'Percorso 4' }
]
</script>