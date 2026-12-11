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

<style scoped>
.location-image{width:100%;display:block;max-height:540px;object-fit:cover;border:1px solid var(--line)}
.map-box{border:1px solid var(--line);border-radius:8px;background:#eee7dc;padding:32px;min-height:300px;display:flex;flex-direction:column;justify-content:center}
.map-box h3{font-family:var(--serif);font-weight:400;font-size:2.15rem;margin:0 0 7px}
.address{color:var(--muted)}
.photo-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:12px}
.photo{overflow:hidden;background:#eee7dc;min-height:240px}
.photo img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s}
.photo:hover img{transform:scale(1.02)}
.photo.big{grid-column:span 7;min-height:480px}
.photo.medium{grid-column:span 5;min-height:234px}
.room-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:15px}
@media(max-width:950px){.room-grid{grid-template-columns:repeat(2,1fr)}.photo.big,.photo.medium{grid-column:span 12;min-height:300px}}
@media(max-width:600px){.room-grid{grid-template-columns:1fr}}
</style>
