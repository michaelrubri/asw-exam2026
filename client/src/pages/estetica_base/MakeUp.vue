<template>
  <ServicePage
      category="Estetica di base"
      name="Make-Up"
      slug="makeup"
      lead="Valorizza la tua bellezza"
      :hero-image="heroImage"
      hero-alt="Strumenti make-up"
      :gallery="gallery"
  >
    <template #default="{ setDescriptionAvailable }">
      <ServiceDescription slug="makeup" @loaded="setDescriptionAvailable" />
    </template>
  </ServicePage>
</template>

<script setup lang="ts">
import ServicePage, { type GalleryItem } from '@/components/ServicePage.vue'
import ServiceDescription from '@/components/ServiceDescription.vue'
import heroImage from '@/assets/make-up/Make-upIntro.jpg'
import Makeup1 from '@/assets/make-up/Make-up1.jpeg'
import Makeup2 from '@/assets/make-up/Make-up2.jpeg'
import Makeup3 from '@/assets/make-up/Make-up3.jpeg'
import Makeup4 from '@/assets/make-up/Make-up4.jpeg'
import Makeup5 from '@/assets/make-up/Make-up5.jpeg'

const gallery: GalleryItem[] = [
  { src: Makeup1, alt: 'Make-up 1' },
  { src: Makeup2, alt: 'Make-up 2' },
  { src: Makeup3, alt: 'Make-up 3' },
  { src: Makeup4, alt: 'Make-up 4' },
  { src: Makeup5, alt: 'Make-up 5' }
]
</script>