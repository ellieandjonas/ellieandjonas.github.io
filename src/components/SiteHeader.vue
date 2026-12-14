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

function changeLanguage (lang) {
  document.body.className = lang;
  setLang(lang)
}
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
      <div v-show="showScrollHint" aria-hidden="true" class="nav-scroll-hint">{{ t('navScrollHint') }}</div>
      <div class="lang-switch">
        <button :class="{ active: lang === 'en' }" @click="changeLanguage('en')">{{ t('langEn') }}</button>
        <button :class="{ active: lang === 'de' }" @click="changeLanguage('de')">{{ t('langDe') }}</button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.topbar{position:sticky;top:0;z-index:30;background:rgba(245,241,232,.97);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.nav-wrap{max-width:var(--max);margin:auto;padding:14px 22px;display:flex;align-items:center;gap:22px}
.brand{text-decoration:none;white-space:nowrap;margin-right:auto}
.brand-main{font-family:var(--serif);font-size:1.55rem;letter-spacing:.05em}
.brand-sub{display:block;font-size:.58rem;letter-spacing:.23em;text-transform:uppercase;color:var(--muted);margin-top:-4px}
nav{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;position:relative;padding-right:2px;scrollbar-gutter:stable}
nav::-webkit-scrollbar{display:none}
nav button{border:0;background:transparent;color:var(--muted);padding:8px 11px;cursor:pointer;white-space:nowrap;font-size:.82rem;letter-spacing:.02em}
nav button:hover,nav button.active{color:var(--ink);box-shadow:inset 0 -1px 0 var(--gold)}
.nav-scroll-hint{display:none}
.lang-switch{display:inline-flex;border:1px solid var(--line);border-radius:8px;padding:2px}
.lang-switch button{border:0;background:transparent;border-radius:6px;padding:5px 9px;font-size:.69rem;letter-spacing:.09em;cursor:pointer}
.lang-switch button.active{background:var(--gold);color:#ffffff}
@media(max-width:950px){.nav-wrap{flex-wrap:wrap}.brand{margin-right:0}nav{order:3;width:100%;padding-right:42px}.lang-switch{margin-left:auto}.nav-scroll-hint{display:block;position:absolute;right:14px;bottom:9px;background:linear-gradient(90deg,rgba(245,241,232,0),rgba(245,241,232,.98) 28%);padding:8px 0 8px 24px;color:var(--muted);font-size:.62rem;letter-spacing:.13em;text-transform:uppercase;pointer-events:none}}
@media(max-width:600px){.nav-wrap{padding:11px 14px}}
</style>
