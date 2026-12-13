<script setup>
import FloorPlanViewer from '../components/FloorPlanViewer.vue'
import PhotoCarousel from '../components/PhotoCarousel.vue'
import RoomCard from '../components/RoomCard.vue'
import GroundFloor from '../components/floorplans/GroundFloor.vue'
import FirstFloor from '../components/floorplans/FirstFloor.vue'
import SecondFloor from '../components/floorplans/SecondFloor.vue'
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

      <div class="divider"></div>
      <h3 class="section-subhead">{{ t('galleryTitle') }}</h3>
      <p class="section-lead">{{ t('groundsText') }}</p>
      <PhotoCarousel :images="GALLERY_IMAGES" :label="t('galleryTitle')" />

      <div class="divider" style='margin-top: 80px;'></div>
      <h3 class="section-subhead">{{ t('roomsTitle') }}</h3>
      <p class="section-lead">{{ t('roomsText') }}</p>
      <div class="room-grid">
        <RoomCard v-for="room in rooms" :key="room.id" :room="room" />
      </div>

      <div class="divider"></div>
      <h3 class="section-subhead">{{ t('planTitle') }}</h3>
      <p class="section-lead">{{ t('planText') }}</p>
      <GroundFloor class="floorplan-test"/>
      <FirstFloor class="floorplan-test" />
      <SecondFloor class="floorplan-test" />
      <FloorPlanViewer />
    </div>
  </section>
</template>

<style scoped>
.location-image{width:100%;display:block;max-height:540px;object-fit:cover;border:1px solid var(--line);border-radius:10px;}
.map-box{border:1px solid var(--line);border-radius:8px;background:#eee7dc;padding:32px;min-height:300px;display:flex;flex-direction:column;justify-content:center}
.map-box h3{font-family:var(--serif);font-weight:400;font-size:2.15rem;margin:0 0 7px}
.address{color:var(--muted)}
.section-lead{max-width:1000px;color:var(--muted);margin:0 0 18px}
.room-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:15px}
@media(max-width:950px){.room-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:600px){.room-grid{grid-template-columns:1fr}}

.floorplan-test {
  width: 900px;
  height: auto;
  margin-bottom: 30px;
}

/* .floorplan-test :deep(.floorplan-image) {
  visibility: none;
} */

</style>
