import { ref } from 'vue'

export const pages = ['welcome', 'info', 'location', 'itinerary', 'things']

const currentPage = ref('location')

export function useNavigation() {
  function navigate(page) {
    if (!pages.includes(page)) return
    currentPage.value = page
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return { currentPage, navigate, pages }
}
