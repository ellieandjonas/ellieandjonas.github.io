<script setup>
import {
    computed,
    ref
} from 'vue'

const props = defineProps({
  room: {
    type: Object,
    required: true,
  },
})

const index = ref(0);

function previous() {
    index.value = index.value == 0 ? props.room.images.length : index.value - 1;
}

function next() {
    index.value = (index.value + 1) % props.room.images.length;
}

const image = computed(() => {
    return props.room.images[index.value];
})

const showPrev = computed(() => {
    return props.room.images.length > 1 && index.value != 0;
})

const showNext = computed(() => {
    return props.room.images.length > 1 && index.value != props.room.images.length - 1;
})
</script>

<template>
    <div class="room-image-container">
        <div class="room-image">
            <img :alt="`${room.id} — ${room.name}`" :src="image" />
        </div>
        <div class="arrow-buttons">
            <button 
                class="arrow prev-arrow"
                type="button"
                @click="previous">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                </svg>
            </button>
            <button 
                class="arrow next-arrow"
                type="button"
                @click="next">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                </svg>
            </button>
        </div>
    </div>
</template>

<style scoped>
.room-image-container{
    position:relative;
}

.room-image{background:#eee7dc}
.room-image img{display:block;width:100%;height:200px;object-fit:cover;filter:saturate(.86)}

.arrow-buttons{
    position:absolute;
    inset:0;
    z-index:2;
    pointer-events:none;
    display: flex;
    justify-content: space-between;
    align-items: center
}

.arrow {
  place-items: center;
  width: 28px;
  height: 28px;
  margin: 0px 10px;

  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;

  pointer-events: auto;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background-color: rgb(0 0 0 / 40%);
  color: #ffffff;

  opacity: 1;
  visibility: visible;
}

.arrow.prev-arrow {
    opacity: v-bind('showPrev ? 1 : 0');
    visibility: v-bind('showPrev ? "visible" : "hidden"');
}

.arrow.next-arrow {
    opacity: v-bind('showNext ? 1 : 0');
    visibility: v-bind('showNext ? "visible" : "hidden"');
}

@media (hover: hover) {
  .arrow {
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.3s ease, visibility 0.3s ease;
  }

  .room-image:hover + .arrow-buttons .prev-arrow, .arrow-buttons:hover .prev-arrow {
        opacity: v-bind('showPrev ? 1 : 0');
        visibility: v-bind('showPrev ? "visible" : "hidden"');
    }

    .room-image:hover + .arrow-buttons .next-arrow, .arrow-buttons:hover .next-arrow {
        opacity: v-bind('showNext ? 1 : 0');
        visibility: v-bind('showNext ? "visible" : "hidden"');
    }
}

.arrow svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>

<!-- const swiper = new Swiper('.swiper', {
  spaceBetween: 16,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  },
  pagination: {
    el: ".swiper-pagination",
    dynamicBullets: true
  }
}); -->