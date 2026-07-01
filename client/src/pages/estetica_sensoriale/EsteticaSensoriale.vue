<template>
  <div class="rituali-page">
    <section class="intro">
      <div class="intro-text">
        <h1 class="intro-title">Rituali Sensoriali</h1>
        <p class="intro-para">
          Un viaggio che coinvolge corpo, mente e sensi. I nostri rituali sensoriali sono ispirati alle tradizioni di benessere di diverse culture, per regalarti un’esperienza profonda di riequilibrio, relax e rigenerazione.
          Ogni trattamento è pensato come un vero percorso emozionale, dove manualità, profumi e texture ti accompagnano in un viaggio unico, capace di ristabilire armonia e vitalità.
        </p>
      </div>
    </section>

    <section
        v-for="(ritual, index) in rituals"
        :key="ritual.slug"
        class="services"
    >
      <div
          class="service-inner"
          :class="{ reverse: index % 2 === 1 }"
      >
        <div class="service-text">
          <h2 class="service-title">
            <span class="brand">{{ displayName(ritual) }}</span>
          </h2>

          <p class="service-lead">
            {{ displayLead(ritual) }}
          </p>

          <router-link
              :to="ritual.to"
              class="cta-link-service"
          >
            Scopri di più
          </router-link>
        </div>

        <figure class="service-media">
          <img
              :src="ritual.image"
              :alt="ritual.alt"
              class="service-image"
              loading="lazy"
          />
        </figure>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { apiFetch, type Service } from '@/lib/api'
import HimalayaImg from '@/assets/estetica_sensoriale/himalaya/HimalayaIntro.jpeg'
import PolinesiaImg from '@/assets/estetica_sensoriale/polinesia/PolinesiaIntro.jpg'
import AmazzoniaImg from '@/assets/estetica_sensoriale/amazzonia/AmazzoniaIntro.jpg'
import MaroccoImg from '@/assets/estetica_sensoriale/marocco/MaroccoIntro2.jpg'
import IndiaImg from '@/assets/estetica_sensoriale/india/IndiaIntro.jpg'

type ServiceSummary = Pick<Service, 'name' | 'lead'>
const services = ref<Record<string, ServiceSummary>>({})

type Ritual = {
  slug: string
  name: string
  lead: string
  to: string
  image: string
  alt: string
}

const rituals: Ritual[] = [
  {
    slug: 'rituale-himalaya',
    name: 'Rituale Himalaya',
    lead: 'Ispirato alla purezza e alla forza energetica delle montagne himalayane, questo rituale è studiato per detossinare, drenare e alleggerire il corpo.',
    to: '/servizi/estetica-sensoriale/rituale-himalaya',
    image: HimalayaImg,
    alt: 'Introduzione rituale Himalaya'
  },
  {
    slug: 'rituale-polinesia',
    name: 'Rituale Polinesia',
    lead: 'Un trattamento che drena, nutre e rigenera, lasciando la pelle morbida, luminosa e delicatamente profumata.',
    to: '/servizi/estetica-sensoriale/rituale-polinesia',
    image: PolinesiaImg,
    alt: 'Introduzione rituale Polinesia'
  },
  {
    slug: 'rituale-amazzonia',
    name: 'Rituale Amazzonia',
    lead: 'Ispirato all’energia primordiale della foresta amazzonica, questo rituale stimola, tonifica e restituisce elasticità alla pelle, risvegliando vitalità e benessere profondo attraverso profumi caldi e manualità distensive.',
    to: '/servizi/estetica-sensoriale/rituale-amazzonia',
    image: AmazzoniaImg,
    alt: 'Introduzione rituale Amazzonia'
  },
  {
    slug: 'rituale-marocco',
    name: 'Rituale Marocco',
    lead: 'Ispirato all’antico rituale dell’hammam, questo trattamento purifica, detossina e rinnova la pelle, lasciandola incredibilmente morbida, luminosa e rigenerata.',
    to: '/servizi/estetica-sensoriale/rituale-marocco',
    image: MaroccoImg,
    alt: 'Introduzione rituale Marocco'
  },
  {
    slug: 'rituale-india',
    name: 'Rituale India',
    lead: 'Un percorso che leviga la pelle, nutre in profondità e dona una straordinaria sensazione di dolcezza e comfort.',
    to: '/servizi/estetica-sensoriale/rituale-india',
    image: IndiaImg,
    alt: 'Introduzione rituale India'
  }
]

function displayName(ritual: Ritual) {
  return services.value[ritual.slug]?.name ?? ritual.name
}

function displayLead(ritual: Ritual) {
  return services.value[ritual.slug]?.lead ?? ritual.lead
}

async function loadServicesDetails() {
  try {
    const data = await apiFetch<{ services: Service[] }>('/services')
    services.value = Object.fromEntries(
        data.services.map((service) => [service.slug, {
          name: service.name,
          lead: service.lead
        }])
    )
  } catch {
    services.value = {}
  }
}

onMounted(() => {
  loadServicesDetails()
  window.addEventListener('services-updated', loadServicesDetails)
})

onBeforeUnmount(() => {
  window.removeEventListener('services-updated', loadServicesDetails)
})
</script>

<style scoped>
.rituali-page {
  --brand: #b85a8a;
  --brand-dark: #8b3f63;
  --accent: #f7e3ec;
  --text: #2b2b2b;
  --muted: #6b6b6b;
  --radius: 12px;
  --shadow-soft: 0 6px 18px rgba(17,17,17,0.08);
  --focus-ring: rgba(184,90,138,0.22);
  --transition: cubic-bezier(.25,.9,.25,1);
}

.intro-text {
  margin: 12px auto 24px;
  text-align: center;
  max-width: 70ch;
  color: var(--muted);
}

.intro-title {
  margin: 0 auto 12px;
  font-size: 48px;
  font-weight: 500;
  font-family: "Playfair Display", Arapey, Georgia, serif;
  color: #000;
  text-align: center;
  max-width: 70ch;
}

.intro-para {
  color: var(--muted);
  line-height: 1.75;
  font-size: 17px;
}

.services {
  margin-bottom: 64px;
  position: relative;
}

.service-inner {
  max-width: 1000px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 32px;
  padding: 32px 24px;
  background: linear-gradient(180deg, rgba(247,230,238,0.9), rgba(255,250,252,0.95));
  border: 1px solid rgba(184,90,138,0.06);
  border-radius: var(--radius);
  box-shadow: var(--shadow-soft);
  transition: transform .35s var(--transition), box-shadow .35s var(--transition);
}

.service-inner:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 40px rgba(184,90,138,0.18);
}

.service-inner.reverse {
  flex-direction: row-reverse;
}

.service-text {
  flex: 1 1 50%;
  min-width: 260px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 0 12px;
  max-width: 520px;
}

.service-inner.reverse .service-text {
  text-align: right;
  align-items: flex-end;
}

.service-text {
  text-align: left;
  align-items: flex-start;
}

.service-title {
  font-family: "Playfair Display", Arapey, Georgia, serif;
  font-size: 30px;
  font-weight: 600;
  color: var(--brand-dark);
  letter-spacing: 0.3px;
}

.brand {
  color: var(--brand);
  background: none;
  padding: 0;
  border-radius: 0;
}

.service-lead {
  color: var(--muted);
  font-size: 17px;
  line-height: 1.75;
}

.cta-link-service {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 160px;
  min-height: 44px;
  text-align: center;
  padding: 0;
  background: linear-gradient(90deg, var(--brand), var(--brand-dark));
  color: #fff;
  text-decoration: none;
  border-radius: 999px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.3px;
  transition: transform .25s var(--transition), box-shadow .25s var(--transition);
  transform: translateZ(0);
  backface-visibility: hidden;
  will-change: transform;
  /*box-shadow: 0 6px 18px rgba(184,90,138,0.18);*/
  box-shadow: 0 8px 24px rgba(184,90,138,0.12);
}

.cta-link-service:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 40px rgba(184,90,138,0.18);
}

.cta-link-service:focus {
  outline: none;
  box-shadow: 0 0 0 6px var(--focus-ring);
}

.service-media {
  flex: 1 1 50%;
  padding: 0 12px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.service-image {
  width: 100%;
  max-width: 520px;
  height: auto;
  border-radius: var(--radius);
  filter: saturate(0.98) contrast(1.02);
  transition: transform .35s var(--transition), box-shadow .35s var(--transition);
}

.service-image:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 16px 40px rgba(184,90,138,0.18);
}

@media (max-width: 880px) {
  .service-inner,
  .service-inner.reverse {
    flex-direction: column !important;
    padding: 24px 16px;
  }

  .service-text {
    text-align: center !important;
    align-items: center !important;
    max-width: 70ch;
  }

  .cta-link-service {
    align-self: center !important;
  }
}

@media (max-width: 480px) {
  .intro-title {
    font-size: 38px;
  }

  .service-title {
    font-size: 24px;
  }

  .service-image {
    max-height: 300px;
    aspect-ratio: 4 / 3;
  }
}

@media (prefers-reduced-motion: reduce) {
  .service-inner,
  .service-image,
  .cta-link-service {
    transition: none !important;
    transform: none !important;
  }
}
</style>