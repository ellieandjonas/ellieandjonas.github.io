<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  images: {
    type: Array,
    default: () => [],
  },
  label: {
    type: String,
    default: 'Photo gallery',
  },
})

const viewport = ref(null)
const index = ref(0)
const count = computed(() => props.images.length)

function slideElements() {
  return viewport.value ? [...viewport.value.querySelectorAll('.slide')] : []
}

function scrollToIndex(target, behavior = 'smooth') {
  const el = viewport.value
  const slide = slideElements()[target]
  if (!el || !slide) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const left = slide.offsetLeft - (el.clientWidth - slide.clientWidth) / 2
  el.scrollTo({ left, behavior: reduced ? 'auto' : behavior })
}

function go(target) {
  if (!count.value) return
  index.value = (target + count.value) % count.value
  scrollToIndex(index.value)
}

function next() {
  go(index.value + 1)
}

function prev() {
  go(index.value - 1)
}

let ticking = false

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    ticking = false
    const el = viewport.value
    if (!el) return
    const center = el.scrollLeft + el.clientWidth / 2
    let nearest = index.value
    let nearestDistance = Infinity
    slideElements().forEach((slide, i) => {
      const slideCenter = slide.offsetLeft + slide.clientWidth / 2
      const distance = Math.abs(slideCenter - center)
      if (distance < nearestDistance) {
        nearestDistance = distance
        nearest = i
      }
    })
    if (nearest !== index.value) index.value = nearest
  })
}

function onResize() {
  scrollToIndex(index.value, 'auto')
}

onMounted(() => {
  window.addEventListener('resize', onResize)
  nextTick(() => scrollToIndex(index.value, 'auto'))
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <div
    v-if="images.length"
    class="carousel"
    role="region"
    :aria-label="label"
    aria-roledescription="carousel"
    tabindex="0"
    @keydown.left.prevent="prev"
    @keydown.right.prevent="next"
  >
    <div ref="viewport" class="carousel-viewport" @scroll.passive="onScroll">
      <div class="carousel-track">
        <figure
          v-for="(image, i) in images"
          :key="image.src"
          class="slide"
          :class="{ active: i === index }"
          :aria-hidden="i !== index"
        >
          <img
            :alt="image.alt"
            :src="image.src"
            :loading="i === 0 ? 'eager' : 'lazy'"
            draggable="false"
          />
          <figcaption class="carousel-caption">{{ image.alt }}</figcaption>
        </figure>
      </div>
    </div>

    <button
      v-if="images.length > 1"
      class="carousel-arrow prev"
      type="button"
      aria-label="Previous photo"
      @click="prev"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M15 18l-6-6 6-6" />
      </svg>
    </button>
    <button
      v-if="images.length > 1"
      class="carousel-arrow next"
      type="button"
      aria-label="Next photo"
      @click="next"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 18l6-6-6-6" />
      </svg>
    </button>

    <div v-if="images.length > 1" class="carousel-dots">
      <button
        v-for="(image, i) in images"
        :key="image.src"
        type="button"
        class="carousel-dot"
        :class="{ active: i === index }"
        :aria-label="`Go to photo ${i + 1} of ${images.length}`"
        :aria-current="i === index ? 'true' : undefined"
        @click="go(i)"
      />
    </div>
  </div>
</template>

<style scoped>
.carousel {
  --slide-h: clamp(210px, 50vh, 400px);
  --slide-w: calc(var(--slide-h) * 1.45);
  --slide-gap: 18px;
  position: relative;
}

.carousel:focus-visible {
  outline: 2px solid var(--gold);
  outline-offset: 3px;
}

.carousel-viewport {
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.carousel-viewport::-webkit-scrollbar {
  display: none;
}

.carousel-track {
  display: flex;
  gap: var(--slide-gap);
  padding-inline: calc(50% - var(--slide-w) / 2);
}

.slide {
  position: relative;
  flex: 0 0 var(--slide-w);
  margin: 0;
  scroll-snap-align: center;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #eee7dc;
  opacity: 0.8;
  transition: opacity 0.3s ease;
}

.slide.active {
  opacity: 1;
}

.slide img {
  display: block;
  width: 100%;
  height: var(--slide-h);
  object-fit: cover;
  filter: saturate(0.92);
  user-select: none;
}

.carousel-caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 42px 16px 12px;
  color: #ffffff;
  font-size: 0.74rem;
  letter-spacing: 0.05em;
  background: linear-gradient(transparent, rgba(24, 19, 14, 0.6));
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.slide.active .carousel-caption {
  opacity: 1;
}

.carousel-arrow {
  position: absolute;
  top: calc(var(--slide-h) / 2);
  transform: translateY(-50%);
  z-index: 2;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 999px;
  background: rgba(32, 27, 22, 0.42);
  color: #ffffff;
  cursor: pointer;
  backdrop-filter: blur(6px);
  transition: background 0.2s ease;
}

.carousel-arrow:hover {
  background: rgba(32, 27, 22, 0.72);
}

.carousel-arrow.prev {
  left: 8px;
}

.carousel-arrow.next {
  right: 8px;
}

.carousel-arrow svg {
  width: 18px;
  height: 18px;
}

.carousel-dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
}

.carousel-dot {
  width: 8px;
  height: 8px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--line);
  cursor: pointer;
  transition: width 0.2s ease, background 0.2s ease;
}

.carousel-dot.active {
  width: 24px;
  background: var(--gold);
}

@media (max-width: 600px) {
  .carousel {
    --slide-h: clamp(180px, 30vh, 260px);
    --slide-w: calc(var(--slide-h) * 1.35);
    --slide-gap: 12px;
  }

  .carousel-arrow {
    width: 36px;
    height: 36px;
  }
}
</style>
