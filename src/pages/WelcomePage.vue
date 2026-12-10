<script setup>
import { useI18n } from '../composables/useI18n'
import { useNavigation } from '../composables/useNavigation'
import { MAPS_URL } from '../data/site'

const { t } = useI18n()
const { navigate } = useNavigation()
</script>

<template>
  <section class="page active" id="welcome">
    <div class="hero">
      <div class="hero-inner">
        <div class="eyebrow">{{ t('eyebrow') }}</div>
        <h1>Jonas &amp;<br />Ellie</h1>
        <div class="hero-date">21 — 25 June 2027 · Château de Veullerot</div>
        <p class="hero-note">{{ t('heroNote') }}</p>
        <p class="hero-status">{{ t('statusNote') }}</p>
        <div class="cta-row">
          <a class="button primary" href="#" @click.prevent="navigate('itinerary')">
            {{ t('seeSchedule') }}
          </a>
          <a class="button" :href="MAPS_URL" rel="noopener" target="_blank">
            {{ t('openMaps') }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
