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

<style scoped>
.hero{color:#f8f3ea;min-height:89vh;position:relative;display:grid;place-items:center;text-align:center;overflow:hidden;background:linear-gradient(rgba(40,34,29,.48),rgba(40,34,29,.82)),url('https://chateauxexperiences.com/wp-content/uploads/2024/01/zsqs-1-of-34-1024x572.jpg') center/cover}
.hero:before{content:"";position:absolute;inset:22px;border:1px solid rgba(154,123,69,.48)}
.hero:after{content:"✦";position:absolute;bottom:36px;color:rgba(190,163,111,.90);font-size:1.1rem}
.hero-inner{position:relative;z-index:1;max-width:900px;padding:80px 24px}
.eyebrow{text-transform:uppercase;letter-spacing:.27em;font-size:.67rem;color:#d7cec0}
.hero h1{color:#f8f3ea;font-family:var(--serif);font-weight:400;font-size:clamp(4.7rem,12vw,9.4rem);line-height:.8;margin:16px 0 0;text-shadow:0 1px 0 rgba(0,0,0,.35)}
.hero-date{color:#f1e9dc;font-family:var(--serif);font-size:1.5rem;margin:28px 0 18px}
.hero-note{max-width:680px;margin:auto;font-size:1rem;color:#f1ece3}
.hero-status{max-width:680px;margin:13px auto 0;font-size:.82rem;letter-spacing:.025em;font-style:italic;color:rgba(241,236,227,.88)}
@media(max-width:600px){.hero{min-height:77vh}.hero h1{font-size:4.6rem}}
</style>
