<script setup>
import RoomPhotos from './RoomPhotos.vue'

defineProps({
  room: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="room-card">
    <div class="room-image">
      <room-photos :room=room />
    </div>
    <div class="room-meta">
      <h3>{{ room.name }}</h3>
      <div class="room-caption">{{ room.chambre }}</div>
    </div>
  </article>
</template>

<style scoped>
.room-card{border:1px solid var(--line);border-radius:8px;background:var(--paper2);overflow:hidden}
.room-image{background:#eee7dc}
.room-image img{display:block;width:100%;height:150px;object-fit:cover;filter:saturate(.86)}
.room-meta{padding:14px 15px 17px}
.room-code{font-size:.66rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}
.room-meta h3{font-family:var(--serif);font-size:1.55rem;font-weight:500;margin:3px 0 1px}
.room-caption{font-size:.74rem;color:var(--muted);letter-spacing:.04em}
</style>
