<script setup>
import { ref } from 'vue'
import { floorPlans } from '../data/floorplans'

const activeFloor = ref(0)
</script>

<template>
  <div>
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

    <floor-plan-test class="floorplan-svg" />
  </div>
  
  <!-- <img src='../assets/rooms/upstairs-bathroom.avif' class="floorplan-photo"/> -->
</template>

<style scoped>
.plan{border:1px solid var(--line);background:#eee7dc;min-height:410px;display:grid;place-items:center;text-align:center;padding:30px}
.plan-inner{max-width:560px}
.plan-inner strong{font-family:var(--serif);font-size:2rem;font-weight:400}
.plan-rule{width:90px;height:1px;background:var(--gold);margin:12px auto}
.floorplan-viewer{padding:18px}
.floorplan-controls{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:16px}
.floor-btn{border:1px solid var(--line);background:transparent;color:var(--ink);padding:10px 18px;border-radius:999px;font:inherit;cursor:pointer;transition:.2s ease}
.floor-btn:hover,.floor-btn.active{background:var(--ink);color:var(--paper)}
.floorplan-image-wrap{overflow:hidden;border:1px solid var(--line);background:#f4f0e8}
.floorplan-image{display:block;width:100%;height:auto;max-height:720px;object-fit:contain}

.floorplan-photo{
  height: 50px; 
  width:auto; 
  margin-left: 500px;
  transition: transform 0.3s ease;
}

.floorplan-photo:hover {
  transform: scale(3);
}

</style>
