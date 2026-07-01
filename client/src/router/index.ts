import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import BeautyCenter from '@/pages/BeautyCenter.vue'

import Nails from '@/pages/estetica_base/Nails.vue'
import Epilazione from '@/pages/estetica_base/Epilazione.vue'
import Massaggi from '@/pages/estetica_base/Massaggi.vue'
import Laminazione from '@/pages/estetica_base/Laminazione.vue'
import MakeUp from '@/pages/estetica_base/MakeUp.vue'

import EsteticaSensoriale from '@/pages/estetica_sensoriale/EsteticaSensoriale.vue'
import RitualeHimalaya from '@/pages/estetica_sensoriale/RitualeHimalaya.vue'
import RitualePolinesia from '@/pages/estetica_sensoriale/RitualePolinesia.vue'
import RitualeAmazzonia from '@/pages/estetica_sensoriale/RitualeAmazzonia.vue'
import RitualeMarocco from '@/pages/estetica_sensoriale/RitualeMarocco.vue'
import RitualeIndia from '@/pages/estetica_sensoriale/RitualeIndia.vue'

import EsteticaAvanzata from '@/pages/estetica_avanzata/EsteticaAvanzata.vue'
import EpilazioneLaser from '@/pages/estetica_avanzata/EpilazioneLaser.vue'
import TrattamentiVisoAvanzati from '@/pages/estetica_avanzata/TrattamentiVisoAvanzati.vue'
import TrattamentiCorpoAvanzatiAvanzati from '@/pages/estetica_avanzata/TrattamentiCorpoAvanzati.vue'

import Contatti from '@/pages/Contatti.vue'
import AdminPrenotazioni from '@/pages/AdminPrenotazioni.vue'
import AdminServizi from '@/pages/AdminServizi.vue'
import ClientiPrenotazioni from '@/pages/ClientiPrenotazioni.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/beauty-center', name: 'Beauty Center', component: BeautyCenter },

  { path: '/servizi/nails', name: 'Nails', component: Nails },
  { path: '/servizi/epilazione', name: 'Epilazione', component: Epilazione },
  { path: '/servizi/massaggi', name: 'Massaggi', component: Massaggi },
  { path: '/servizi/laminazione', name: 'Laminazione', component: Laminazione },
  { path: '/servizi/makeup', name: 'MakeUp', component: MakeUp },

  { path: '/servizi/estetica-sensoriale', name: 'Estetica Sensoriale', component: EsteticaSensoriale },
  { path: '/servizi/estetica-sensoriale/rituale-himalaya', name: 'Rituale Himalaya', component: RitualeHimalaya },
  { path: '/servizi/estetica-sensoriale/rituale-polinesia', name: 'Rituale Polinesia', component: RitualePolinesia },
  { path: '/servizi/estetica-sensoriale/rituale-amazzonia', name: 'Rituale Amazzonia', component: RitualeAmazzonia },
  { path: '/servizi/estetica-sensoriale/rituale-marocco', name: 'Rituale Marocco', component: RitualeMarocco },
  { path: '/servizi/estetica-sensoriale/rituale-india', name: 'Rituale India', component: RitualeIndia },

  { path: '/servizi/estetica-avanzata', name: 'Estetica Avanzata', component: EsteticaAvanzata },
  { path: '/servizi/estetica-avanzata/epilazione-laser', name: 'Epilazione Laser', component: EpilazioneLaser },
  { path: '/servizi/estetica-avanzata/trattamenti-viso-avanzati', name: 'Trattamenti Viso Avanzati', component: TrattamentiVisoAvanzati },
  { path: '/servizi/estetica-avanzata/trattamenti-corpo-avanzati', name: 'Trattamenti Corpo Avanzati', component: TrattamentiCorpoAvanzatiAvanzati },

  { path: '/contatti', name: 'Contatti', component: Contatti },

  { path: '/mie-prenotazioni', name: 'Mie Prenotazioni', component: ClientiPrenotazioni },
  { path: '/admin/prenotazioni', name: 'Admin Prenotazioni', component: AdminPrenotazioni },
  { path: '/admin/servizi', name: 'Admin Servizi', component: AdminServizi }
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, left: 0 }
  }
})