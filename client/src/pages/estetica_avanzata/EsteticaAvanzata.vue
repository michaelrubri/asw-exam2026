<template>
  <div class="estetica-avanzata-page">
    <section class="intro">
      <div class="intro-text">
        <h1 class="intro-title">Estetica Avanzata</h1>
        <p class="intro-para">
          L'estetica avanzata rappresenta l'evoluzione dei trattamenti di bellezza tradizionali, unendo metodologie professionali a tecnologie all'avanguardia per migliorare la qualità della pelle e rimodellare il corpo in modo profondo, mirato e duraturo.
          A differenza dell'estetica classica, si concentra su risultati visibili, progressivi e spesso non invasivi, agendo su inestetismi complessi come rughe, macchie, lassità cutanea, cellulite e adiposità localizzate.
        </p>
      </div>
    </section>

    <section
        v-for="(service, index) in AdvancedServices"
        :key="service.slug"
        class="services"
    >
      <div
          class="service-inner"
          :class="{ reverse: index % 2 === 1 }"
      >
        <div class="service-text">
          <h2 class="service-title">
            <span class="brand">{{ displayName(service) }}</span>
          </h2>

          <p class="service-lead">
            {{ displayLead(service) }}
          </p>

          <router-link
              :to="service.to"
              class="cta-link-service"
          >
            Scopri di più
          </router-link>
        </div>

        <figure class="service-media">
          <img
              :src="service.image"
              :alt="service.alt"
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
import EpilazioneLaserImg from '@/assets/estetica_avanzata/epilazione_laser/EpilazioneLaserIntro.jpg'
import TrattamentiVisoAvanzatiImg from '@/assets/estetica_avanzata/trattamenti_viso_avanzati/TrattamentiVisoAvanzatiIntro.jpg'
import TrattamentiCorpoAvanzatiImg from '@/assets/estetica_avanzata/trattamenti_corpo_avanzati/TrattamentiCorpoIntro1.jpg'

type ServiceSummary = Pick<Service, 'name' | 'lead'>
const services = ref<Record<string, ServiceSummary>>({})

type AdvancedService = {
  slug: string
  name: string
  lead: string
  to: string
  image: string
  alt: string
}

const AdvancedServices: AdvancedService[] = [
  {
    slug: 'epilazione-laser',
    name: 'Epilazione Laser',
    lead: 'La depilazione non è più solo una necessità stagionale, ma un vero rituale di bellezza e benessere quotidiano.',
    to: '/servizi/estetica-avanzata/epilazione-laser',
    image: EpilazioneLaserImg,
    alt: 'Introduzione epilazione laser'
  },
  {
    slug: 'trattamenti-viso-avanzati',
    name: 'Trattamenti Viso',
    lead: 'Nel nostro istituto trasformiamo la classica pulizia del viso in un vero e proprio trattamento di estetica specifica e avanzata',
    to: '/servizi/estetica-avanzata/trattamenti-viso-avanzati',
    image: TrattamentiVisoAvanzatiImg,
    alt: 'Introduzione trattamenti viso avanzati'
  },
  {
    slug: 'trattamenti-corpo-avanzati',
    name: 'Trattamenti Corpo',
    lead: 'Oggi l’estetica corpo non si limita al semplice massaggio, ma si basa su tecnologie avanzate e protocolli personalizzati capaci di intervenire in profondità sui tessuti.',
    to: '/servizi/estetica-avanzata/trattamenti-corpo-avanzati',
    image: TrattamentiCorpoAvanzatiImg,
    alt: 'Introduzione trattamenti corpo avanzati'
  }
]

function displayName(service: AdvancedService) {
  return services.value[service.slug]?.name ?? service.name
}

function displayLead(service: AdvancedService) {
  return services.value[service.slug]?.lead ?? service.lead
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
.estetica-avanzata-page {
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
  /*background: linear-gradient(180deg, #ffffff, #fff7fb);*/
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

  .service-media {
    width: 100%;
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