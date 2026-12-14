<script setup>
import { useI18n } from '../composables/useI18n'
import { MAPS_URL } from '../data/site'

const { t } = useI18n()

const covered = [
  'coveredVenue',
  'coveredDinners',
  'coveredMonday',
  'coveredGrill',
  'coveredCake',
  'coveredDinner',
  'coveredPizza',
  'coveredBar',
]

const organise = [
  'bringBreakfast',
  'bringLunch',
  'bringDrinks',
  'bringTravel',
  'bringSalad',
  'bringSoap',
  'bringGames',
]

const practicalLeft = [
  { label: 'parkingLabel', text: 'parkingText' },
  { label: 'checkinLabel', text: 'checkinText' },
  { label: 'linenLabel', text: 'linenText' },
  { label: 'wifiLabel', text: 'wifiText' },
  { label: 'storageLabel', text: 'storageText' },
]

const practicalRight = [
  { label: 'dressLabel', text: 'dressText' },
  { label: 'seatingLabel', text: 'seatingText' },
  { label: 'carsLabel', text: 'carText' },
  { label: 'olympicsLabel', text: 'olympicsText' },
]
</script>

<template>
  <section class="page active" id="info">
    <div class="section">
      <div class="section-head">
        <div class="kicker">{{ t('infoKicker') }}</div>
        <h2>{{ t('infoTitle') }}</h2>
        <p>{{ t('infoIntro') }}</p>
      </div>

      <div class="expect">
        <div class="card soft">
          <h3>{{ t('coveredTitle') }}</h3>
          <div v-for="key in covered" :key="key" class="expect-item">{{ t(key) }}</div>
        </div>
        <div class="card">
          <h3>{{ t('expectedTitle') }}</h3>
          <div v-for="key in organise" :key="key" class="expect-item">{{ t(key) }}</div>
        </div>
      </div>

      <div class="rule-title"><span>{{ t('beforeTitle') }}</span></div>
      <div class="grid-3">
        <div class="card">
          <h3>{{ t('rsvpHeading') }}</h3>
          <p>{{ t('rsvpText') }}</p>
        </div>
        <div class="card">
          <h3>{{ t('arrivalCardTitle') }}</h3>
          <p>{{ t('arrivalCardText') }}</p>
        </div>
        <div class="card">
          <h3>{{ t('dietCardTitle') }}</h3>
          <p>{{ t('dietCardText') }}</p>
        </div>
      </div>

      <div class="rule-title"><span>{{ t('practicalTitle') }}</span></div>
      <div class="grid-2">
        <div class="card soft">
          <div v-for="row in practicalLeft" :key="row.label" class="info-row">
            <div class="info-label">{{ t(row.label) }}</div>
            <div>{{ row.literal ?? t(row.text) }}</div>
          </div>
        </div>
        <div class="card">
          <div v-for="row in practicalRight" :key="row.label" class="info-row">
            <div class="info-label">{{ t(row.label) }}</div>
            <div>{{ t(row.text) }}</div>
          </div>
        </div>
      </div>

      <div class="rule-title"><span>{{ t('saladTitle') }}</span></div>
      <div class="card soft">
        <p>{{ t('saladText') }}</p>
      </div>

      <div class="rule-title"><span>{{ t('giftsTitle') }}</span></div>
      <div class="card soft">
        <p>{{ t('giftsText') }}</p>
      </div>

      <div class="rule-title"><span>{{ t('travelTitle') }}</span></div>
      <div class="grid-2">
        <div class="card">
          <h3>{{ t('venueName') }}</h3>
          <p>{{ t('locationAddress') }}</p>
          <div style="margin-top: 12px">
            <a class="button primary" :href="MAPS_URL" rel="noopener" target="_blank">
              {{ t('openMaps') }}
            </a>
          </div>
        </div>
        <div class="card soft">
          <h3>{{ t('transportTitle') }}</h3>
          <p>{{ t('transportText') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.expect{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.expect-item{padding:11px 0;border-top:1px solid var(--line)}
.info-row{display:grid;grid-template-columns:175px 1fr;gap:18px;padding:15px 0;border-top:1px solid var(--line)}
.info-row:last-child{border-bottom:1px solid var(--line)}
.info-label{font-size:.68rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
@media(max-width:950px){.expect{grid-template-columns:1fr}.info-row{grid-template-columns:1fr}}
</style>
