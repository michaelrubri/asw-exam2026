<template>
  <ServicePage
      category="Estetica Avanzata"
      name="Trattamenti Viso Avanzati"
      slug="trattamenti-viso-avanzati"
      lead="Rispondiamo alle esigenze specifiche di ogni viso"
      :hero-image="heroImage"
      hero-alt="Procedura trattamenti viso avanzati"
      :gallery="gallery"
  >
    <template #default="{ setDescriptionAvailable }">
      <ServiceDescription slug="trattamenti-viso-avanzati" @loaded="setDescriptionAvailable" />
    </template>
  </ServicePage>
</template>

<script setup lang="ts">
import ServicePage, { type GalleryItem } from '@/components/ServicePage.vue'
import ServiceDescription from '@/components/ServiceDescription.vue'
import heroImage from '@/assets/estetica_avanzata/trattamenti_viso_avanzati/TrattamentiVisoAvanzatiIntro.jpg'
import TrattamentiVisoAvanzati1 from '@/assets/estetica_avanzata/trattamenti_viso_avanzati/TrattamentiVisoAvanzati1.jpeg'
import TrattamentiVisoAvanzati2 from '@/assets/estetica_avanzata/trattamenti_viso_avanzati/TrattamentiVisoAvanzati2.jpeg'
import TrattamentiVisoAvanzati6 from '@/assets/estetica_avanzata/trattamenti_viso_avanzati/TrattamentiVisoAvanzati6.jpeg'
import TrattamentiVisoAvanzati7 from '@/assets/estetica_avanzata/trattamenti_viso_avanzati/TrattamentiVisoAvanzati7.jpeg'
import TrattamentiVisoAvanzati8 from '@/assets/estetica_avanzata/trattamenti_viso_avanzati/TrattamentiVisoAvanzati8.jpeg'
import TrattamentiVisoAvanzati9 from '@/assets/estetica_avanzata/trattamenti_viso_avanzati/TrattamentiVisoAvanzati9.jpeg'
import TrattamentiVisoAvanzati10 from '@/assets/estetica_avanzata/trattamenti_viso_avanzati/TrattamentiVisoAvanzati10.jpeg'
import TrattamentiVisoAvanzati11 from '@/assets/estetica_avanzata/trattamenti_viso_avanzati/TrattamentiVisoAvanzati11.jpeg'

const gallery: GalleryItem[] = [
  { src: TrattamentiVisoAvanzati1, alt: 'Trattamento 1' },
  { src: TrattamentiVisoAvanzati2, alt: 'Trattamento 2' },
  { src: TrattamentiVisoAvanzati6, alt: 'Trattamento 6' },
  { src: TrattamentiVisoAvanzati7, alt: 'Trattamento 7' },
  { src: TrattamentiVisoAvanzati8, alt: 'Trattamento 8' },
  { src: TrattamentiVisoAvanzati9, alt: 'Trattamento 9' },
  { src: TrattamentiVisoAvanzati10, alt: 'Trattamento 10' },
  { src: TrattamentiVisoAvanzati11, alt: 'Trattamento 11' }
]
</script>