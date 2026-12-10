<script setup>
import { useI18n } from '../composables/useI18n'
import { AIRPORTS, DIJON_MAPS_URL, PLACES } from '../data/site'

const { t } = useI18n()
</script>

<template>
  <section class="page active" id="things">
    <div class="section">
      <div class="section-head">
        <div class="kicker">{{ t('guideKicker') }}</div>
        <h2>{{ t('guideTitle') }}</h2>
        <p>{{ t('guideText') }}</p>
      </div>

      <div class="rule-title"><span>{{ t('dijonTitle') }}</span></div>
      <div class="card">
        <h3>{{ t('dijonCardTitle') }}</h3>
        <p>{{ t('dijonCardText') }}</p>
        <div class="cta-row" style="justify-content: flex-start">
          <a class="button primary" :href="DIJON_MAPS_URL" rel="noopener" target="_blank">
            Dijon on Google Maps
          </a>
        </div>
      </div>

      <div class="rule-title"><span>{{ t('guideShoppingTitle') }}</span></div>
      <div class="place-grid">
        <div v-for="place in PLACES" :key="place.name" class="place-card">
          <h3>{{ place.name }}</h3>
          <p>{{ t(place.textKey) }}</p>
          <a :href="place.url" rel="noopener" target="_blank">{{ t('openMaps') }}</a>
        </div>
      </div>

      <div class="rule-title"><span>{{ t('guideAirportTitle') }}</span></div>
      <div class="place-grid">
        <div v-for="airport in AIRPORTS" :key="airport.name" class="place-card">
          <h3>{{ airport.name }}</h3>
          <p>{{ t(airport.textKey) }}</p>
          <a :href="airport.url" rel="noopener" target="_blank">{{ t('openMaps') }}</a>
        </div>
      </div>
    </div>
  </section>
</template>
