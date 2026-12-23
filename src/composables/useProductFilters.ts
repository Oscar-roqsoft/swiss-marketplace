// composables/useProductFilters.ts
import { reactive, computed } from 'vue'

export interface Filters {
  categories: string[]
  priceMin: number | null
  priceMax: number | null
  minRating: number | null
  inStockOnly: boolean
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest',
  search: string 
}

// ── Module-scoped: created ONCE, shared by every caller ──
const filters = reactive<Filters>({
  categories: [],
  priceMin: null,
  priceMax: null,
  minRating: null,
  inStockOnly: false,
  sortBy: 'featured',
  search: '', 
})

const reset = () => {
  filters.categories = []
  filters.priceMin = null
  filters.priceMax = null
  filters.minRating = null
  filters.inStockOnly = false
  filters.sortBy = 'featured'
}

const activeCount = computed(
  () =>
    filters.categories.length +
    (filters.priceMin !== null ? 1 : 0) +
    (filters.priceMax !== null ? 1 : 0) +
    (filters.minRating !== null ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0)
)

export const useProductFilters = () => {
  return { filters, reset, activeCount }
}