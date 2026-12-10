<script setup>
import FloorPlanViewer from '../components/FloorPlanViewer.vue'
import RoomCard from '../components/RoomCard.vue'
import { useI18n } from '../composables/useI18n'
import { rooms } from '../data/rooms'
import { CHATEAU_IMAGE, GALLERY_IMAGES, MAPS_URL } from '../data/site'

const { t } = useI18n()
</script>

<template>
  <section class="page active" id="location">
    <div class="section">
      <div class="section-head">
        <div class="kicker">Château de Veullerot</div>
        <h2>{{ t('locationTitle') }}</h2>
        <p>{{ t('locationText') }}</p>
      </div>

      <div class="grid-2">
        <div>
          <img alt="Château de Veullerot" class="location-image" :src="CHATEAU_IMAGE" />
        </div>
        <div class="map-box">
          <div class="kicker">Location</div>
          <h3>21430 Liernais, France</h3>
          <p class="address">Hameau de Veullerot · Château de Veullerot</p>
          <div class="cta-row" style="justify-content: flex-start">
            <a class="button primary" :href="MAPS_URL" rel="noopener" target="_blank">
              {{ t('openMaps') }}
            </a>
          </div>
        </div>
      </div>

      <div style="height: 30px"></div>
      <div class="section-head">
        <div class="kicker">{{ t('galleryKicker') }}</div>
        <h2>{{ t('galleryTitle') }}</h2>
      </div>
      <div class="photo-grid">
        <div
          v-for="(image, index) in GALLERY_IMAGES"
          :key="image.src"
          :class="index === 0 ? 'photo big' : 'photo medium'"
        >
          <img :alt="image.alt" :src="image.src" />
        </div>
      </div>

      <div style="height: 36px"></div>
      <div class="section-head">
        <div class="kicker">{{ t('roomsKicker') }}</div>
        <h2>{{ t('roomsTitle') }}</h2>
        <p>{{ t('roomsText') }}</p>
      </div>
      <div class="room-grid">
        <RoomCard v-for="room in rooms" :key="room.id" :room="room" />
      </div>

      <div style="height: 38px"></div>
      <div class="section-head">
        <div class="kicker">{{ t('planKicker') }}</div>
        <h2>{{ t('planTitle') }}</h2>
      </div>
      <FloorPlanViewer />
    </div>
  </section>
</template>
