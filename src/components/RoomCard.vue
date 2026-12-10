<script setup>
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
      <img :alt="`${room.id} — ${room.name}`" :src="room.image" />
    </div>
    <div class="room-meta">
      <h3>{{ room.name }}</h3>
      <div class="room-caption">{{ room.chambre }}</div>
    </div>
  </article>
</template>
