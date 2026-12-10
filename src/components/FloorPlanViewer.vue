<script setup>
import { ref } from 'vue'
import { floorPlans } from '../data/floorplans'

const activeFloor = ref(0)
</script>

<template>
  <div class="plan floorplan-viewer">
    <div aria-label="Château floors" class="floorplan-controls" role="tablist">
      <button
        v-for="(plan, index) in floorPlans"
        :key="plan.label"
        :aria-selected="activeFloor === index"
        :class="{ active: activeFloor === index }"
        class="floor-btn"
        role="tab"
        type="button"
        @click="activeFloor = index"
      >
        {{ plan.label }}
      </button>
    </div>
    <div class="floorplan-image-wrap">
      <img
        :alt="floorPlans[activeFloor].alt"
        :src="floorPlans[activeFloor].image"
        class="floorplan-image"
      />
    </div>
  </div>
</template>
