<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const modules = [Navigation, Pagination];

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

function slidesPerView () {
  if (window.innerWidth < 768) { return 1; }
  if (window.innerWidth < 1280) { return 1.5; }
  return 2.5;
}

</script>

<template>
  <Swiper
    :modules="modules"
    :slides-per-view="slidesPerView()"
    :space-between="16"
    :initial-slide="0"
    :centered-slides="true"
    :loop="true"
    navigation
    :pagination="{ clickable: true }">
    <SwiperSlide 
      v-for="image in props.images">
      <figure>
          <img
            :src="image.src"
            :alt="image.alt || ''"
            draggable="false"
          />

          <figcaption v-if="image.caption">
            {{ image.caption }}
          </figcaption>
        </figure>
    </SwiperSlide>

  </Swiper>
</template>

<style scoped>

.swiper {
  --slide-h: clamp(210px, 50vh, 400px);
  --slide-w: calc(var(--slide-h) * 1.45);

  height: clamp(210px, 50vh, 400px);
  width: 100%;

  overflow-x: clip;
  overflow-y: visible;
}

.swiper-wrapper {

}

.swiper-slide {
  width: var(--slide-w);
  height: var(--slide-h);
  border-radius: 10px;
}

.swiper-slide figure {
  width: 100%;
  height: 100%;
  margin: 0;
  display: flex;
  flex-direction: column;
}

.swiper-slide img {
  width: 100%;
  flex: 1;
  min-height: 0;
  object-fit: cover;
  border-radius: 10px;
}

.swiper-slide figcaption {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  color: white;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.65));
}

.swiper :deep(.swiper-button-prev), :deep(.swiper-button-next) {
  width: 35px !important;
  height: 35px !important;
  color: white !important;
  background: rgba(0,0,0,.7) !important;
  border-radius: 50% !important;
  padding: 10px !important;
  margin: 0px 10px !important;
  stroke-width: 1.5 !important;

  opacity: 0 !important;
  visibility: hidden !important;
  transition: opacity 0.3s ease, visibility 0.3s ease !important;
}

@media (min-width: 781px) {
  .swiper:hover :deep(.swiper-button-prev), .swiper:hover :deep(.swiper-button-next) {
    opacity: 1 !important;
    visibility: visible !important;
  }
}

.swiper :deep(.swiper-pagination-bullets) {
  bottom: -35px !important;
}

.swiper :deep(.swiper-pagination-bullet-active) {
  background: #9a7b45 !important;
}

</style>
