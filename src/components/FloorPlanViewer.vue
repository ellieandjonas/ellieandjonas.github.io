<script setup>
import { ref } from 'vue'
import { floorPlans } from '../data/floorplans'
import GroundFloor from './floorplans/GroundFloor.vue'
import FirstFloor from './floorplans/FirstFloor.vue'
import SecondFloor from './floorplans/SecondFloor.vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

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
        {{ t(plan.labelKey) }}
      </button>
      <p class="floorplan-hint">{{ t('floorplanHint') }}</p>
    </div>
    <div class="floorplan-svg-wrap">
      <GroundFloor v-if="activeFloor == 0" class="floorplan-svg"/>
      <FirstFloor v-if="activeFloor == 1" class="floorplan-svg" />
      <SecondFloor v-if="activeFloor == 2" class="floorplan-svg" />
    </div>

    <floor-plan-test class="floorplan-svg" />
  </div>
  
</template>

<style scoped>
.plan{border:1px solid var(--line);background:#eee7dc;min-height:410px;display:grid;place-items:center;text-align:center;padding:30px}
.plan-inner{max-width:560px}
.plan-inner strong{font-family:var(--serif);font-size:2rem;font-weight:400}
.plan-rule{width:90px;height:1px;background:var(--gold);margin:12px auto}
.floorplan-viewer{padding:18px}
.floorplan-controls{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:16px}
.floor-btn{border:1px solid var(--line);background:transparent;color:var(--ink);height:40px;width:90px;border-radius:999px;font:inherit;font-size:14px;font-family: var(--sans);cursor:pointer;transition:.2s ease}
.floor-btn:hover,.floor-btn.active{background:var(--ink);color:var(--paper)}
.floorplan-svg-wrap{overflow:hidden;background:#f4f0e8}
.floorplan-svg{display:block;width:100%;height:auto;max-height:720px;object-fit:contain}
.floorplan-hint{font-size:14px;font-family: var(--sans);font-style:italic;margin-left:15px;}

</style>
