import type { ServiceType } from '../models/Service.js'

export const services: ServiceType[] = [
    {
        name: 'Nails',
        slug: 'nails',
        category: 'estetica_base',
        lead: 'Scopri i nostri trattamenti e design personalizzati.',
        description: 'Trattamenti unghie, manicure e cura estetica delle mani.',
        durationInMinutes: 60,
        price: null,
        active: true,
        order: 10
    },
    {
        name: 'Epilazione',
        slug: 'epilazione',
        category: 'estetica_base',
        lead: 'Scopri un\'esperienza delicata e impeccabile.',
        description: 'Servizi di epilazione tradizionale per viso e corpo.',
        durationInMinutes: 45,
        price: null,
        active: true,
        order: 20
    },
    {
        name: 'Massaggi',
        slug: 'massaggi',
        category: 'estetica_base',
        lead: 'Riequilibra corpo e mente.',
        description: 'Massaggi estetici e trattamenti manuali per benessere e relax.',
        durationInMinutes: 60,
        price: null,
        active: true,
        order: 30
    },
    {
        name: 'Laminazione',
        slug: 'laminazione',
        category: 'estetica_base',
        lead: 'Per chi desidera uno sguardo perfetto.',
        description: 'Laminazione ciglia e sopracciglia per valorizzare lo sguardo.',
        durationInMinutes: 60,
        price: null,
        active: true,
        order: 40
    },
    {
        name: 'Make-up',
        slug: 'makeup',
        category: 'estetica_base',
        lead: 'Valorizza la tua bellezza.',
        description: 'Make-up professionale per eventi, cerimonie e occasioni speciali.',
        durationInMinutes: 75,
        price: null,
        active: true,
        order: 50
    },
    {
        name: 'Rituale Himalaya',
        slug: 'rituale-himalaya',
        category: 'estetica_sensoriale',
        lead: 'Un rituale detossinante ispirato alla purezza e alla forza delle montagne himalayane.',
        description: 'Rituale sensoriale ispirato alla forza e alla purezza delle montagne himalayane.',
        durationInMinutes: 90,
        price: null,
        active: true,
        order: 110
    },
    {
        name: 'Rituale Polinesia',
        slug: 'rituale-polinesia',
        category: 'estetica_sensoriale',
        lead: 'Un trattamento che drena, nutre e rigenera, lasciando la pelle morbida e luminosa.',
        description: 'Trattamento sensoriale nutriente e rigenerante ispirato alla Polinesia.',
        durationInMinutes: 90,
        price: null,
        active: true,
        order: 120
    },
    {
        name: 'Rituale Amazzonia',
        slug: 'rituale-amazzonia',
        category: 'estetica_sensoriale',
        lead: 'Un rituale energizzante che stimola, tonifica e restituisce elasticita alla pelle.',
        description: 'Rituale tonificante e distensivo ispirato alla foresta amazzonica.',
        durationInMinutes: 90,
        price: null,
        active: true,
        order: 130
    },
    {
        name: 'Rituale Marocco',
        slug: 'rituale-marocco',
        category: 'estetica_sensoriale',
        lead: 'Un trattamento ispirato all\'hammam che purifica, detossina e rinnova la pelle.',
        description: 'Percorso purificante e rinnovante ispirato al rituale hammam.',
        durationInMinutes: 90,
        price: null,
        active: true,
        order: 140
    },
    {
        name: 'Rituale India',
        slug: 'rituale-india',
        category: 'estetica_sensoriale',
        lead: 'Un percorso che leviga la pelle, nutre in profondita e dona comfort.',
        description: 'Rituale levigante e nutriente ispirato alle tradizioni di benessere indiane.',
        durationInMinutes: 90,
        price: null,
        active: true,
        order: 150
    },
    {
        name: 'Epilazione Laser',
        slug: 'epilazione-laser',
        category: 'estetica_avanzata',
        lead: 'Sentiti a tuo agio con la tua pelle.',
        description: 'Trattamento avanzato per la riduzione progressiva dei peli superflui.',
        durationInMinutes: 45,
        price: null,
        active: true,
        order: 210
    },
    {
        name: 'Trattamenti Viso Avanzati',
        slug: 'trattamenti-viso-avanzati',
        category: 'estetica_avanzata',
        lead: 'Rispondiamo alle esigenze specifiche di ogni viso.',
        description: 'Trattamenti viso specifici con tecniche e tecnologie professionali.',
        durationInMinutes: 75,
        price: null,
        active: true,
        order: 220
    },
    {
        name: 'Trattamenti Corpo Avanzati',
        slug: 'trattamenti-corpo-avanzati',
        category: 'estetica_avanzata',
        lead: 'Migliora la qualita della tua pelle e la silhouette.',
        description: 'Percorsi corpo mirati per inestetismi, rimodellamento e tonicita.',
        durationInMinutes: 75,
        price: null,
        active: true,
        order: 230
    }
]