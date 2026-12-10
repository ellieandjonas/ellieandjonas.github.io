<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from '../composables/useI18n'
import { useNavigation } from '../composables/useNavigation'

const { t, lang, setLang } = useI18n()
const { currentPage, navigate } = useNavigation()

const navItems = [
  { page: 'welcome', labelKey: 'navWelcome' },
  { page: 'info', labelKey: 'navInfo' },
  { page: 'location', labelKey: 'navLocation' },
  { page: 'itinerary', labelKey: 'navItinerary' },
  { page: 'things', labelKey: 'navThings' },
]

const navEl = ref(null)
const showScrollHint = ref(false)

function updateScrollHint() {
  const el = navEl.value
  if (!el) return
  const hasOverflow = el.scrollWidth > el.clientWidth + 4
  const isAtEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
  showScrollHint.value = hasOverflow && !isAtEnd && window.innerWidth <= 950
}

function go(page) {
  navigate(page)
  nextTick(updateScrollHint)
}

onMounted(() => {
  navEl.value?.addEventListener('scroll', updateScrollHint, { passive: true })
  window.addEventListener('resize', updateScrollHint)
  setTimeout(updateScrollHint, 50)
})

onBeforeUnmount(() => {
  navEl.value?.removeEventListener('scroll', updateScrollHint)
  window.removeEventListener('resize', updateScrollHint)
})

watch(currentPage, () => nextTick(updateScrollHint))
</script>

<template>
  <header class="topbar">
    <div class="nav-wrap">
      <a class="brand" href="#" @click.prevent="go('welcome')">
        <span class="brand-main">Jonas &amp; Ellie</span>
        <span class="brand-sub">{{ t('brandSub') }}</span>
      </a>
      <nav ref="navEl" aria-label="Main navigation">
        <button
          v-for="item in navItems"
          :key="item.page"
          :class="{ active: currentPage === item.page }"
          @click="go(item.page)"
        >
          {{ t(item.labelKey) }}
        </button>
      </nav>
      <div v-show="showScrollHint" aria-hidden="true" class="nav-scroll-hint">swipe →</div>
      <div class="lang-switch">
        <button :class="{ active: lang === 'en' }" @click="setLang('en')">EN</button>
        <button :class="{ active: lang === 'de' }" @click="setLang('de')">DE</button>
      </div>
    </div>
  </header>
</template>
