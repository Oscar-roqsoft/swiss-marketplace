// stores/products.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Product {
  id: string
  sku: string
  name: string
  description: string
  badge: string
  brand: string
  category: { id: string; slug: string; name: string } | null
  price: number
  oldPrice: number
  stock: number
  image: string
  images: string[]
  colors: { value: string; label: string; color: string }[]
  sizes: { value: string; label: string; disabled?: boolean }[]
  isLatest: boolean
  isBestSeller: boolean
  isDeal: boolean
  rating: number
  reviews: number
  createdAt: string
}

export const useProductsStore = defineStore('products', () => {
  // ─── State ──────────────────────────────────────────
  const items = ref<Product[]>([])
  const current = ref<Product | null>(null)
  const related = ref<Product[]>([])
  const searchResults = ref<Product[]>([])

  // ─── Cache tracking ─────────────────────────────────
  const itemsFetchedAt = ref(0)
  const currentFetchedAt = ref(0)
  const relatedFetchedAt = ref(0)
  const searchFetchedAt = ref(0)

  // ─── Status ─────────────────────────────────────────
  const loading = ref(false)
  const searching = ref(false)

  // ─── Pagination ─────────────────────────────────────
  const pagination = ref({ total: 0, page: 1, pages: 1, limit: 12 })

  // ─── Getters ────────────────────────────────────────
  const count = computed(() => items.value.length)
  const isEmpty = computed(() => items.value.length === 0)

  // ─── Setters ────────────────────────────────────────
  const setProducts = (list: Product[]) => {
    items.value = list
    itemsFetchedAt.value = Date.now()
  }
  const setCurrent = (p: Product | null) => {
    current.value = p
    currentFetchedAt.value = Date.now()
  }
  const setRelated = (list: Product[]) => {
    related.value = list
    relatedFetchedAt.value = Date.now()
  }
  const setSearchResults = (list: Product[]) => {
    searchResults.value = list
    searchFetchedAt.value = Date.now()
  }
  const setLoading = (v: boolean) => { loading.value = v }
  const setSearching = (v: boolean) => { searching.value = v }
  const setPagination = (p: typeof pagination.value) => { pagination.value = p }

  const invalidate = () => {
    itemsFetchedAt.value = 0
    currentFetchedAt.value = 0
    relatedFetchedAt.value = 0
    searchFetchedAt.value = 0
  }

  return {
    // state
    items, current, related, searchResults, loading, searching,
    pagination,
    // cache timestamps
    itemsFetchedAt, currentFetchedAt, relatedFetchedAt, searchFetchedAt,
    // getters
    count, isEmpty,
    // setters
    setProducts, setCurrent, setRelated, setSearchResults,
    setLoading, setSearching, setPagination,
    invalidate,
  }
})