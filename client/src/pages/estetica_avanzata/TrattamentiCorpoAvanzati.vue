<template>
  <ServicePage
      category="Estetica Avanzata"
      name="Trattamenti Corpo Avanzati"
      slug="trattamenti-corpo-avanzati"
      lead="Migliora la qualità della tua pelle e la silhouette"
      :hero-image="heroImage"
      hero-alt="Procedura trattamenti corpo avanzati"
      :gallery="gallery"
  >
    <template #default="{ setDescriptionAvailable }">
      <ServiceDescription slug="trattamenti-corpo-avanzati" @loaded="setDescriptionAvailable" />
    </template>
  </ServicePage>
</template>

<script setup lang="ts">
import ServicePage, { type GalleryItem } from '@/components/ServicePage.vue'
import ServiceDescription from '@/components/ServiceDescription.vue'
import heroImage from '@/assets/estetica_avanzata/trattamenti_corpo_avanzati/TrattamentiCorpoIntro2.jpg'
import TrattamentiCorpo1 from '@/assets/estetica_avanzata/trattamenti_corpo_avanzati/TrattamentiCorpo1.jpeg'
import TrattamentiCorpo2 from '@/assets/estetica_avanzata/trattamenti_corpo_avanzati/TrattamentiCorpo2.jpeg'
import TrattamentiCorpo3 from '@/assets/estetica_avanzata/trattamenti_corpo_avanzati/TrattamentiCorpo3.jpeg'
import TrattamentiCorpo4 from '@/assets/estetica_avanzata/trattamenti_corpo_avanzati/TrattamentiCorpo4.jpeg'
import TrattamentiCorpo5 from '@/assets/estetica_avanzata/trattamenti_corpo_avanzati/TrattamentiCorpo5.jpeg'
import TrattamentiCorpo6 from '@/assets/estetica_avanzata/trattamenti_corpo_avanzati/TrattamentiCorpo6.jpeg'
import TrattamentiCorpo7 from '@/assets/estetica_avanzata/trattamenti_corpo_avanzati/TrattamentiCorpo7.jpeg'
import TrattamentiCorpo8 from '@/assets/estetica_avanzata/trattamenti_corpo_avanzati/TrattamentiCorpo8.jpeg'
import TrattamentiCorpo9 from '@/assets/estetica_avanzata/trattamenti_corpo_avanzati/TrattamentiCorpo9.jpeg'
import TrattamentiCorpo10 from '@/assets/estetica_avanzata/trattamenti_corpo_avanzati/TrattamentiCorpo10.jpeg'
import TrattamentiCorpo11 from '@/assets/estetica_avanzata/trattamenti_corpo_avanzati/TrattamentiCorpo11.jpeg'
import TrattamentiCorpo12 from '@/assets/estetica_avanzata/trattamenti_corpo_avanzati/TrattamentiCorpo12.jpeg'

const gallery: GalleryItem[] = [
  { src: TrattamentiCorpo1, alt: 'Trattamento 1' },
  { src: TrattamentiCorpo2, alt: 'Trattamento 2' },
  { src: TrattamentiCorpo3, alt: 'Trattamento 3' },
  { src: TrattamentiCorpo4, alt: 'Trattamento 4' },
  { src: TrattamentiCorpo5, alt: 'Trattamento 5' },
  { src: TrattamentiCorpo6, alt: 'Trattamento 6' },
  { src: TrattamentiCorpo7, alt: 'Trattamento 7' },
  { src: TrattamentiCorpo8, alt: 'Trattamento 8' },
  { src: TrattamentiCorpo9, alt: 'Trattamento 9' },
  { src: TrattamentiCorpo10, alt: 'Trattamento 10' },
  { src: TrattamentiCorpo11, alt: 'Trattamento 11' },
  { src: TrattamentiCorpo12, alt: 'Trattamento 12' }
]
</script>