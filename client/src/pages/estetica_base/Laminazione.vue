<template>
  <ServicePage
      category="Estetica di base"
      name="Laminazione"
      slug="laminazione"
      lead="Per chi desidera uno sguardo perfetto"
      :hero-image="heroImage"
      hero-alt="Strumenti laminazione"
      :gallery="gallery"
  >
    <template #default="{ setDescriptionAvailable }">
      <ServiceDescription slug="laminazione" @loaded="setDescriptionAvailable" />
    </template>
  </ServicePage>
</template>

<script setup lang="ts">
import ServicePage, { type GalleryItem } from '@/components/ServicePage.vue'
import ServiceDescription from '@/components/ServiceDescription.vue'
import heroImage from '@/assets/laminazione/LaminazioneIntro2.jpg'
import Laminazione1 from '@/assets/laminazione/Laminazione1.jpeg'
import Laminazione2 from '@/assets/laminazione/Laminazione2.jpeg'
import Laminazione3 from '@/assets/laminazione/Laminazione3.jpeg'
import Laminazione4 from '@/assets/laminazione/Laminazione4.jpeg'

const gallery: GalleryItem[] = [
  { src: Laminazione1, alt: 'Laminazione 1' },
  { src: Laminazione2, alt: 'Laminazione 2' },
  { src: Laminazione3, alt: 'Laminazione 3' },
  { src: Laminazione4, alt: 'Laminazione 4' }
]
</script>