import { ref } from 'vue'
import { translations } from '../data/translations'

const STORAGE_KEY = 'weddingLang'
const supportedLanguages = Object.keys(translations)

function readStoredLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored && supportedLanguages.includes(stored)) return stored
  } catch {
    // localStorage can be unavailable (private mode); fall back to English.
  }
  return 'en'
}

const lang = ref(readStoredLanguage())

if (typeof document !== 'undefined') {
  document.documentElement.lang = lang.value
}

function t(key) {
  return translations[lang.value]?.[key] ?? key
}

function setLang(next) {
  if (!supportedLanguages.includes(next)) return
  lang.value = next
  if (typeof document !== 'undefined') document.documentElement.lang = next
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // Ignore storage failures.
  }
}

export function useI18n() {
  return { lang, t, setLang }
}
