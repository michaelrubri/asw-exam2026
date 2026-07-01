<template>
  <div class="service-page">
    <section class="service-hero">
      <img
          class="hero-bg"
          :src="heroImage"
          :alt="heroAlt"
          fetchpriority="high"
      />
      <div class="hero-overlay">
        <h1 class="hero-name">{{ displayName }}</h1>
        <p class="hero-lead">{{ displayLead }}</p>
      </div>
    </section>

    <section class="service-intro">
      <div class="inner">
        <h1 class="service-category">{{ displayCategory }}</h1>
        <h2 class="service-name">{{ displayName }}</h2>
        <div class="service-description">
          <slot :set-description-available="setDescriptionAvailable" />
          <p v-if="descriptionAvailable === false">Descrizione non disponibile :(</p>
        </div>
      </div>
    </section>

    <section class="service-gallery">
      <div class="inner">
        <h3 class="gallery-title">Galleria</h3>

        <!-- Desktop -->
        <div
            v-if="!isMobile"
            class="gallery-grid"
        >
          <figure
              v-for="(img, idx) in gallery"
              :key="img.src"
              class="gallery-item"
          >
            <button
                class="thumb-btn"
                @click="openLightbox(idx)"
            >
              <img
                  :src="img.src"
                  :alt="img.alt"
                  loading="lazy"
                  class="thumb-image"
              />
            </button>
          </figure>
        </div>

        <!-- Mobile -->
        <div
            v-else
            class="mobile"
        >
          <div
              class="mobile-frame"
              @touchstart="onTouchStart"
              @touchmove="onTouchMove"
              @touchend="onTouchEnd"
          >
            <img
                v-if="currentMobile"
                :src="currentMobile.src"
                :alt="currentMobile.alt"
                class="mobile-image"
                loading="lazy"
            />
          </div>

          <div class="mobile-dots">
            <button
                v-for="(img, idx) in gallery"
                :key="img.src"
                class="dot"
                :class="{ active: idx === mobileIndex }"
                @click="goToMobileImage(idx)"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Lightbox solo desktop -->
    <div
        v-if="lightboxOpen && !isMobile"
        class="lightbox"
        @click.self="closeLightbox"
    >
      <button class="lightbox-close" @click="closeLightbox">
        ×
      </button>

      <div class="lightbox-inner">
        <button class="nav prev" @click.stop="prevImage">
          ‹
        </button>

        <img
            v-if="currentImage"
            :src="currentImage.src"
            :alt="currentImage.alt"
            class="lightbox-image"
        />

        <button class="nav next" @click.stop="nextImage">
          ›
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { apiFetch, type Service } from '@/lib/api'

export type GalleryItem = {
  src: string
  alt: string
}

const props = defineProps<{
  category: string
  name: string
  lead: string
  slug?: string
  heroImage: string
  heroAlt: string
  gallery: GalleryItem[]
}>()

const service = ref<Service | null>(null)
const descriptionAvailable = ref<boolean | null>(null)
const categoryLabels: Record<string, string> = {
  estetica_base: 'Estetica base',
  estetica_sensoriale: 'Estetica sensoriale',
  estetica_avanzata: 'Estetica avanzata'
}

const displayName = computed(() => service.value?.name ?? props.name)
const displayLead = computed(() => service.value?.lead ?? props.lead)
const displayCategory = computed(() => {
  const serviceCategory = service.value?.category

  if (!serviceCategory) {
    return props.category
  }

  return categoryLabels[serviceCategory] ?? serviceCategory
})

async function loadServiceDetails() {
  if (!props.slug) return

  try {
    const data = await apiFetch<{ service: Service }>(`/services/page/${props.slug}`)
    service.value = data.service
  } catch {
    service.value = null
  }
}

function setDescriptionAvailable(value: boolean) {
  descriptionAvailable.value = value
}

/* Desktop lightbox */
const lightboxOpen = ref(false)
const currentIndex = ref(0)
const currentImage = computed(() => props.gallery[currentIndex.value] ?? null)

function lockScroll() {
  document.documentElement.style.overflow = 'hidden'
  document.body.style.overflow = 'hidden'
}

function unlockScroll() {
  document.documentElement.style.overflow = ''
  document.body.style.overflow = ''
}

function openLightbox(index: number) {
  if (isMobile.value || !props.gallery.length) return
  currentIndex.value = index
  lightboxOpen.value = true
  lockScroll()
}

function closeLightbox() {
  lightboxOpen.value = false
  unlockScroll()
}

function prevImage() {
  if (!props.gallery.length) return
  currentIndex.value = (currentIndex.value - 1 + props.gallery.length) % props.gallery.length
}

function nextImage() {
  if (!props.gallery.length) return
  currentIndex.value = (currentIndex.value + 1) % props.gallery.length
}

function onKey(e: KeyboardEvent) {
  if (!lightboxOpen.value || isMobile.value) return

  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowLeft') prevImage()
  if (e.key === 'ArrowRight') nextImage()
}

/* Mobile */
const isMobile = ref(false)
const mobileIndex = ref(0)
let autoplay: number | null = null

const currentMobile = computed(() => props.gallery[mobileIndex.value] ?? null)

const touchStartX = ref<number | null>(null)
const touchCurrentX = ref<number | null>(null)
const swipeThreshold = 50

function updateIsMobile() {
  isMobile.value = window.innerWidth <= 520

  if (isMobile.value) {
    closeLightbox()
    startAutoplay()
  } else {
    stopAutoplay()
  }
}

function goToMobileImage(index: number) {
  mobileIndex.value = index
  restartAutoplay()
}

function prevMobileImage() {
  if (!props.gallery.length) return
  mobileIndex.value = (mobileIndex.value - 1 + props.gallery.length) % props.gallery.length
}

function nextMobileImage() {
  if (!props.gallery.length) return
  mobileIndex.value = (mobileIndex.value + 1) % props.gallery.length
}

function startAutoplay() {
  if (!isMobile.value || props.gallery.length <= 1) return

  stopAutoplay()

  autoplay = window.setInterval(() => {
    nextMobileImage()
  }, 3000)
}

function stopAutoplay() {
  if (autoplay !== null) {
    clearInterval(autoplay)
    autoplay = null
  }
}

function restartAutoplay() {
  stopAutoplay()
  startAutoplay()
}

function handleVisibilityChange() {
  if (!isMobile.value) return

  if (document.hidden) {
    stopAutoplay()
  } else {
    startAutoplay()
  }
}

function onTouchStart(e: TouchEvent) {
  if (!isMobile.value) return
  touchStartX.value = e.touches[0]?.clientX ?? null
  touchCurrentX.value = null
}

function onTouchMove(e: TouchEvent) {
  if (!isMobile.value || touchStartX.value === null) return
  touchCurrentX.value = e.touches[0]?.clientX ?? null
}

function onTouchEnd() {
  if (!isMobile.value || touchStartX.value === null || touchCurrentX.value === null) {
    touchStartX.value = null
    touchCurrentX.value = null
    return
  }

  const deltaX = touchStartX.value - touchCurrentX.value

  if (Math.abs(deltaX) >= swipeThreshold) {
    if (deltaX > 0) {
      nextMobileImage()
    } else {
      prevMobileImage()
    }
    restartAutoplay()
  }

  touchStartX.value = null
  touchCurrentX.value = null
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', updateIsMobile)
  document.addEventListener('visibilitychange', handleVisibilityChange)
  updateIsMobile()
  loadServiceDetails()
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', updateIsMobile)
  document.removeEventListener('visibilitychange', handleVisibilityChange)
  stopAutoplay()
  unlockScroll()
})
</script>

<style scoped>
.service-page {
  width: 100%;
  box-sizing: border-box;
}

/* Hero */
.service-hero {
  position: relative;
  width: 100%;
  height: 420px;
  display: block;
  overflow: hidden;
  border-radius: 8px;
  margin-bottom: 28px;
}

.hero-bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: brightness(0.85);
}

.hero-overlay {
  position: relative;
  left: 50%;
  bottom: 50%;
  transform: translate(-50%, -50%);
  color: #fff;
  text-shadow: 0 6px 18px rgba(0,0,0,0.45);
  text-align: center;
  padding: 12px 20px;
  width: calc(100% - 48px);
  max-width: 900px;
  box-sizing: border-box;
  pointer-events: none;
}

.hero-name {
  margin: 0 0 6px;
  font-size: 36px;
  font-weight: 700;
  font-family: "Cormorant Garamond", Georgia, "Times New Roman", serif;
  line-height: 1;
  letter-spacing: 2px;
  text-size-adjust: 100%;
}

.hero-lead {
  margin: 0;
  font-size: 16px;
  font-family: Poppins, Helvetica, Arial, Lucida, sans-serif;
}

/* Intro */
.service-intro {
  text-align: center;
}

.inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 16px;
  box-sizing: border-box;
}

.service-category {
  margin-bottom: 10px;
  color: rgb(236, 213, 197);
  font-family: Poppins, Helvetica, Arial, Lucida, sans-serif;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 10px;
  text-transform: uppercase;
}

.service-name {
  margin: 0 auto 12px;
  font-size: 45px;
  font-weight: 500;
  font-family: Arapey, Georgia, "Times New Roman", serif;
  color: #111;
  display: block;
}

.service-description {
  display: block;
  margin: 0 auto 24px;
  color: #333;
  line-height: 1.6;
  max-width: 70ch;
  white-space: normal;
  box-sizing: border-box;
}

.service-description :deep(p) {
  margin: 0 0 16px;
}

.service-description :deep(.service-inline-video) {
  width: 100%;
  max-width: 360px;
  margin: 2.5rem auto;
  display: block;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  background: #fdf9f8;
}

.service-description :deep(.service-inline-video:focus) {
  outline: 3px solid #e8b7c8;
  outline-offset: 4px;
}

.service-description :deep(ul) {
  margin: 12px 0 24px;
  padding-left: 1.25rem;
  text-align: center;
}

.service-description :deep(li + li) {
  margin-top: 6px;
}

.service-description :deep(.treatment) {
  font-family: Arapey, Georgia, "Times New Roman", serif;
  font-weight: 650;
  font-size: 18px;
  font-style: italic;
}

/* Galleria */
.service-gallery {
  margin-bottom: 20px;
}

.gallery-title {
  margin: 0 0 16px;
  color: rgb(236, 213, 197);
  font-family: Poppins, Helvetica, Arial, Lucida, sans-serif;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 10px;
  text-align: center;
  text-transform: uppercase;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.gallery-item {
  margin: 0;
}

.thumb-btn {
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  border-radius: 8px;
  overflow: hidden;
}

.thumb-image {
  width: 100%;
  height: 220px;
  object-fit: cover;
  display: block;
  transition: transform .18s ease, filter .18s ease;
}

.thumb-btn:focus .thumb-image,
.thumb-btn:hover .thumb-image {
  transform: scale(1.03);
  filter: brightness(0.95);
  outline: none;
}

/* Mobile carousel */
.mobile {
  width: 100%;
}

.mobile-frame {
  width: 100%;
  overflow: hidden;
  border-radius: 10px;
  touch-action: pan-y;
}

.mobile-image {
  width: 100%;
  height: 480px;
  object-fit: cover;
  display: block;
}

.mobile-dots {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.dot {
  width: 9px;
  height: 9px;
  border: none;
  border-radius: 50%;
  background: #d7c3b7;
  cursor: pointer;
  padding: 0;
  transition: transform .18s ease, opacity .18s ease;
}

.dot.active {
  background: #b8937f;
  transform: scale(1.15);
}

.dot:focus {
  outline: 2px solid #b8937f;
  outline-offset: 3px;
}

/* Lightbox */
.lightbox {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 24px;
}

.lightbox-inner {
  position: relative;
  max-width: 1100px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-image {
  max-width: 100%;
  max-height: 80vh;
  border-radius: 8px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.6);
}

.lightbox-close {
  position: absolute;
  top: 18px;
  right: 18px;
  background: transparent;
  color: #fff;
  border: none;
  font-size: 28px;
  cursor: pointer;
}

.nav {
  background: rgba(255,255,255,0.06);
  color: #fff;
  border: none;
  font-size: 36px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  margin: 0 12px;
}

.nav:focus,
.lightbox-close:focus {
  outline: 2px solid #fff;
  outline-offset: 4px;
}

/* Responsive */
@media (max-width: 980px) {
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .hero-name {
    font-size: 30px;
  }

  .service-hero {
    height: 360px;
  }

  .thumb-image {
    height: 180px;
  }
}

@media (max-width: 768px) {
  .service-description :deep(.service-inline-video) {
    border-radius: 12px;
    margin: 1.8rem auto;
  }
}

@media (max-width: 520px) {
  .hero-overlay {
    width: calc(100% - 32px);
    padding: 10px 12px;
  }

  .hero-name {
    font-size: 24px;
  }
}
</style>