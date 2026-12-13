<script setup>
import SiteHeader from './components/SiteHeader.vue'
import WelcomePage from './pages/WelcomePage.vue'
import InfoPage from './pages/InfoPage.vue'
import LocationPage from './pages/LocationPage.vue'
import ItineraryPage from './pages/ItineraryPage.vue'
import AreaGuidePage from './pages/AreaGuidePage.vue'
import { useI18n } from './composables/useI18n'
import { useNavigation } from './composables/useNavigation'

const { t } = useI18n()
const { currentPage } = useNavigation()
</script>

<template>
  <SiteHeader />
  <main>
    <WelcomePage v-if="currentPage === 'welcome'" />
    <InfoPage v-else-if="currentPage === 'info'" />
    <LocationPage v-else-if="currentPage === 'location'" />
    <ItineraryPage v-else-if="currentPage === 'itinerary'" />
    <AreaGuidePage v-else-if="currentPage === 'things'" />
  </main>
  <footer class="footer">
    <div class="footer-inner">
      <div>{{ t('footerDate') }}</div>
      <div>Château de Veullerot · France</div>
    </div>
  </footer>
</template>

<style scoped>
.footer{border-top:1px solid var(--line);padding:30px 22px 55px;color:var(--muted);font-size:.8rem}
.footer-inner{max-width:var(--max);margin:auto;display:flex;justify-content:space-between;gap:20px}
@media(max-width:600px){.footer-inner{flex-direction:column}}
</style>
