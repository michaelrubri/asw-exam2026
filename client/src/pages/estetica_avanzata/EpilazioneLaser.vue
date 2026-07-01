<template>
  <ServicePage
      category="Estetica Avanzata"
      name="Epilazione Laser Diodo 808 nm Progressiva Permanente"
      slug="epilazione-laser"
      lead="Sentiti a proprio agio con la tua pelle"
      :hero-image="heroImage"
      hero-alt="Procedura epilazione laser"
      :gallery="gallery"
  >
    <template #default="{ setDescriptionAvailable }">
      <ServiceDescription slug="epilazione-laser" @loaded="setDescriptionAvailable" />
    </template>
  </ServicePage>
</template>

<script setup lang="ts">
import ServicePage, { type GalleryItem } from '@/components/ServicePage.vue'
import ServiceDescription from '@/components/ServiceDescription.vue'
import heroImage from '@/assets/estetica_avanzata/epilazione_laser/EpilazioneLaserIntro.jpg'
import EpilazioneLaser1 from '@/assets/estetica_avanzata/epilazione_laser/EpilazioneLaser1.jpeg'
import EpilazioneLaser2 from '@/assets/estetica_avanzata/epilazione_laser/EpilazioneLaser2.jpeg'

const gallery: GalleryItem[] = [
  { src: EpilazioneLaser1, alt: 'Epilazione 1' },
  { src: EpilazioneLaser2, alt: 'Epilazione 2' }
]
</script>