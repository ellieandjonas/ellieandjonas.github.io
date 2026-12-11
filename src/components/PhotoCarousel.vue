
<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue'

const props = defineProps({
  images: {
    type: Array,
    required: true,
  },
  label: {
    type: String,
    default: '',
  },
})

const index = ref(0)
const viewport = ref(null)
const track = ref(null)

const measuredStep = ref(0)
const direction = ref(0)
const activeSlot = ref(2)

const isAnimating = ref(false)
const resetting = ref(false)

let transitionTimeout = null
let resizeObserver = null

const imageCount = computed(() => props.images.length)

const windowImages = computed(() => {
  if (!imageCount.value) return []

  return [-2, -1, 0, 1, 2].map((offset, slot) => {
    const imageIndex =
      ((index.value + offset) % imageCount.value + imageCount.value) %
      imageCount.value

    return {
      ...props.images[imageIndex],
      imageIndex,
      slot,
    }
  })
})

function measureStep() {
  if (!track.value) return

  const slides = track.value.querySelectorAll('.carousel-slide')

  if (slides.length < 2) return

  const first = slides[0].getBoundingClientRect()
  const second = slides[1].getBoundingClientRect()

  measuredStep.value =
    second.left + second.width / 2 -
    (first.left + first.width / 2)
}

function clearTransitionTimeout() {
  if (transitionTimeout) {
    clearTimeout(transitionTimeout)
    transitionTimeout = null
  }
}

/**
 * Resets the carousel without allowing the browser to animate
 * the track back to its resting position.
 *
 * The image order and track position are updated together.
 */
async function applyInstantReset(newIndex) {
  resetting.value = true
  direction.value = 0
  activeSlot.value = 2
  index.value = newIndex

  await nextTick()

  // Force the browser to calculate the new layout while
  // transitions are still disabled.
  if (track.value) {
    track.value.getBoundingClientRect()
  }

  // Re-enable transitions only after the reset position
  // has been committed.
  requestAnimationFrame(() => {
    resetting.value = false
    isAnimating.value = false
  })
}

function finishTransition() {
  if (!isAnimating.value || resetting.value) return

  clearTransitionTimeout()

  const nextIndex =
    ((index.value + direction.value) % imageCount.value +
      imageCount.value) %
    imageCount.value

  applyInstantReset(nextIndex)
}

function onTransitionEnd(event) {
  if (event.target !== track.value) return
  if (event.propertyName !== 'transform') return

  finishTransition()
}

function navigate(dir) {
  if (isAnimating.value || imageCount.value <= 1) return

  measureStep()

  isAnimating.value = true
  direction.value = dir
  activeSlot.value = dir === 1 ? 3 : 1

  // Fallback in case transitionend doesn't fire.
  clearTransitionTimeout()

  transitionTimeout = setTimeout(() => {
    finishTransition()
  }, 600)
}

function next() {
  navigate(1)
}

function previous() {
  navigate(-1)
}

async function go(target) {
  if (isAnimating.value || target === index.value) return

  clearTransitionTimeout()
  isAnimating.value = true

  await applyInstantReset(target)
}

function handleResize() {
  measureStep()
}

watch(
  () => props.images.length,
  async () => {
    clearTransitionTimeout()

    index.value = 0
    direction.value = 0
    activeSlot.value = 2
    isAnimating.value = false
    resetting.value = true

    await nextTick()

    measureStep()

    if (track.value) {
      track.value.getBoundingClientRect()
    }

    requestAnimationFrame(() => {
      resetting.value = false
    })
  },
)

onMounted(() => {
  measureStep()

  if (typeof ResizeObserver !== 'undefined' && viewport.value) {
    resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(viewport.value)
  } else {
    window.addEventListener('resize', handleResize)
  }
})

onBeforeUnmount(() => {
  clearTransitionTimeout()

  if (resizeObserver) {
    resizeObserver.disconnect()
  } else {
    window.removeEventListener('resize', handleResize)
  }
})
</script>

<template>
  <div
    class="carousel"
    :class="{
      'moving-next': direction === 1 && !resetting,
      'moving-prev': direction === -1 && !resetting,
      resetting,
      single: imageCount <= 1,
    }"
  >
    <div
      ref="viewport"
      class="carousel-viewport"
    >
      <div
        ref="track"
        class="carousel-track"
        :style="{
          '--measured-step': `${measuredStep}px`,
        }"
        @transitionend="onTransitionEnd"
      >
        <figure
          v-for="image in windowImages"
          :key="image.slot"
          class="carousel-slide"
          :class="{
            active: image.slot === activeSlot,
          }"
          :aria-hidden="image.slot !== 2"
        >
          <img
            :src="image.src"
            :alt="image.alt || ''"
            draggable="false"
          />

          <figcaption v-if="image.caption">
            {{ image.caption }}
          </figcaption>
        </figure>
      </div>
    </div>

    <div class="carousel-controls" v-if="imageCount > 1">
  <button
    class="carousel-arrow carousel-arrow-prev"
    type="button"
    aria-label="Previous image"
    :disabled="isAnimating"
    @click="previous"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  </button>

  <div class="carousel-dots">
    <button
      v-for="(_, i) in images"
      :key="i"
      type="button"
      class="carousel-dot"
      :class="{ active: i === index }"
      :aria-label="`Go to image ${i + 1}`"
      :aria-current="i === index ? 'true' : undefined"
      @click="go(i)"
    />
  </div>
</div>

  <button
    class="carousel-arrow carousel-arrow-next"
    type="button"
    aria-label="Next image"
    :disabled="isAnimating"
    @click="next"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  </button>
</div>
</template>

<style scoped>
.carousel {
  --slide-h: clamp(210px, 50vh, 400px);
  --slide-w: calc(var(--slide-h) * 1.45);
  --slide-gap: 18px;

  position: relative;
  width: 100%;
}

.carousel-viewport {
  position: relative;
  width: 100%;
  height: var(--slide-h);
  overflow: hidden;
}

.carousel-track {
  position: absolute;
  top: 0;
  left: 50%;

  display: flex;
  gap: var(--slide-gap);

  width: max-content;
  transform: translate3d(-50%, 0, 0);

  transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.moving-next .carousel-track {
  transform: translate3d(
    calc(-50% - var(--measured-step)),
    0,
    0
  );
}

.moving-prev .carousel-track {
  transform: translate3d(
    calc(-50% + var(--measured-step)),
    0,
    0
  );
}

/*
 * Critical: while resetting, transitions are disabled.
 * This prevents the track from animating back to center.
 */
.resetting .carousel-track {
  transition: none !important;
}

.carousel-slide {
  box-sizing: border-box;
  flex: 0 0 var(--slide-w);
  width: var(--slide-w);
  min-width: 0;
  height: var(--slide-h);

  margin: 0;
  overflow: hidden;
  border-radius: 10px;

  /* opacity: 0.55;
  transition: opacity 400ms ease; */
}

.carousel-slide.active {
  opacity: 1;
}

.carousel-slide img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
}

.carousel-slide figcaption {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 10px;
  color: white;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.65));
}

.carousel-controls {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
}

.carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);

  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  padding: 0;

  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;

  pointer-events: auto;
}

.carousel-arrow svg {
  width: 28px;
  height: 28px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.carousel-arrow-prev {
  left: -48px;
}

.carousel-arrow-next {
  right: -48px;
}

.carousel-arrow:disabled {
  opacity: 0.35;
  cursor: default;
}

.carousel-dots {
  position: absolute;
  left: 50%;
  bottom: -28px;
  transform: translateX(-50%);

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  pointer-events: auto;
}

.carousel-dot {
  width: 8px;
  height: 8px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.35;
  cursor: pointer;
}

.carousel-dot.active {
  opacity: 1;
}

/* .carousel-dot:disabled {
  cursor: default;
} */

.carousel-label {
  margin-top: 12px;
  text-align: center;
}

@media (max-width: 600px) {
  .carousel {
    --slide-h: clamp(180px, 42vh, 300px);
    --slide-w: calc(var(--slide-h) * 1.2);
    --slide-gap: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .carousel-track,
  .carousel-slide {
    transition-duration: 0.01ms;
  }
}
</style>
