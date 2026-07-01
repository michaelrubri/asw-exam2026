<template>
  <ServicePage
      category="Estetica di base"
      name="Massaggi"
      slug="massaggi"
      lead="Riequilibra corpo e mente"
      :hero-image="heroImage"
      hero-alt="Sala massaggi"
      :gallery="gallery"
  >
    <template #default="{ setDescriptionAvailable }">
      <ServiceDescription slug="massaggi" @loaded="setDescriptionAvailable" />
    </template>
  </ServicePage>
</template>

<script setup lang="ts">
import ServicePage, { type GalleryItem } from '@/components/ServicePage.vue'
import ServiceDescription from '@/components/ServiceDescription.vue'
import heroImage from '@/assets/massaggi/MassaggiIntro.jpeg'
import Massaggio1 from '@/assets/massaggi/Massaggi1.jpeg'
import Massaggio2 from '@/assets/massaggi/Massaggi2.jpeg'
import Massaggio3 from '@/assets/massaggi/Massaggi3.jpeg'
import Massaggio4 from '@/assets/massaggi/Massaggi4.jpeg'
import Massaggio5 from '@/assets/massaggi/Massaggi5.jpeg'
import Massaggio6 from '@/assets/massaggi/Massaggi6.jpeg'
import Massaggio7 from '@/assets/massaggi/Massaggi7.jpeg'
import Massaggio8 from '@/assets/massaggi/Massaggi8.jpeg'
import Massaggio9 from '@/assets/massaggi/Massaggi9.jpeg'
import Massaggio10 from '@/assets/massaggi/Massaggi10.jpeg'

const gallery: GalleryItem[] = [
  { src: Massaggio1, alt: 'Massaggio 1' },
  { src: Massaggio2, alt: 'Massaggio 2' },
  { src: Massaggio3, alt: 'Massaggio 3' },
  { src: Massaggio4, alt: 'Massaggio 4' },
  { src: Massaggio5, alt: 'Massaggio 5' },
  { src: Massaggio6, alt: 'Massaggio 6' },
  { src: Massaggio7, alt: 'Massaggio 7' },
  { src: Massaggio8, alt: 'Massaggio 8' },
  { src: Massaggio9, alt: 'Massaggio 9' },
  { src: Massaggio10, alt: 'Massaggio 10' }
]
</script>