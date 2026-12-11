<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const modules = [Navigation, Pagination];

const props = defineProps({
  room: {
    type: Object,
    required: true,
  },
})

</script>

<template>
    <Swiper
    :modules="modules"
    :slides-per-view="1"
    :initial-slide="0"
    navigation
    :pagination="{ clickable: true }">
    <SwiperSlide 
      v-for="image in props.room.images">
      <div class="room-image">
            <img :alt="`${room.id} — ${room.name}`" :src="image" />
        </div>
    </SwiperSlide>

  </Swiper>
</template>

<style scoped>

.swiper {
  overflow-x: clip;
  overflow-y: visible;
}

.swiper :deep(.swiper-button-prev), :deep(.swiper-button-next) {
  width: 28px !important;
  height: 28px !important;
  color: white !important;
  background: rgba(0,0,0,.4) !important;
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
  bottom: -25px !important;
}

.swiper :deep(.swiper-pagination-bullet) {
    height: 6px;
    width: 6px;
}

.swiper :deep(.swiper-pagination-bullet-active) {
  background: #9a7b45 !important;
}

.room-image-container{
    position:relative;
}

.room-image{background:#eee7dc}
.room-image img{display:block;width:100%;height:200px;object-fit:cover;filter:saturate(.86)}


</style>
