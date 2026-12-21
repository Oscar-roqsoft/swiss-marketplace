// composables/useProductFilters.ts
import { reactive, computed } from 'vue'

export interface Filters {
  categories: string[]
  priceMin: number | null
  priceMax: number | null
  minRating: number | null
  inStockOnly: boolean
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest'
}

export const useProductFilters = () => {
  const filters = reactive<Filters>({
    categories: [],
    priceMin: null,
    priceMax: null,
    minRating: null,
    inStockOnly: false,
    sortBy: 'featured',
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

  return { filters, reset, activeCount }
}