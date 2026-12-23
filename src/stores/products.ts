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
  isNew: boolean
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

  // NEW: remember what query the current items came from
  const itemsQueryKey = ref<string>('')
  const currentId = ref<string>('')
  const relatedId = ref<string>('')

  // ─── Status ─────────────────────────────────────────
  const loading = ref(false)
  const searching = ref(false)

  // ─── Pagination ─────────────────────────────────────
  const pagination = ref({ total: 0, page: 1, pages: 1, limit: 12 })

  // ─── Getters ────────────────────────────────────────
  const count = computed(() => items.value.length)
  const isEmpty = computed(() => items.value.length === 0)

  // ─── Setters ────────────────────────────────────────
  const setProducts = (list: Product[], queryKey = '') => {
    items.value = list
    itemsFetchedAt.value = Date.now()
    itemsQueryKey.value = queryKey
  }

  const setCurrent = (p: Product | null, id = '') => {
    current.value = p
    currentFetchedAt.value = Date.now()
    currentId.value = id
  }

  const setRelated = (list: Product[], id = '') => {
    related.value = list
    relatedFetchedAt.value = Date.now()
    relatedId.value = id
  }
  const findInList = (id: string) => {
    return items.value.find((p) => p.id === id) || null
  }

  const setSearchResults = (list: Product[]) => {
    searchResults.value = list
    searchFetchedAt.value = Date.now()
  }
  // Add this in the store
    const queryCache = ref<Record<string, { items: Product[]; pagination: any; fetchedAt: number }>>({})

    const getCachedQuery = (key: string) => queryCache.value[key]
    const setCachedQuery = (key: string, data: { items: Product[]; pagination: any }) => {
    queryCache.value[key] = { ...data, fetchedAt: Date.now() }
    }
    const clearQueryCache = () => { queryCache.value = {} }

  const setLoading = (v: boolean) => { loading.value = v }
  const setSearching = (v: boolean) => { searching.value = v }
  const setPagination = (p: typeof pagination.value) => { pagination.value = p }

  const invalidate = () => {
    itemsFetchedAt.value = 0
    currentFetchedAt.value = 0
    relatedFetchedAt.value = 0
    searchFetchedAt.value = 0
    itemsQueryKey.value = ''
    currentId.value = ''
    relatedId.value = ''
  }

  return {
    // state
    items, current, related, searchResults, loading, searching,
    pagination,
    // cache timestamps
    itemsFetchedAt, currentFetchedAt, relatedFetchedAt, searchFetchedAt,
    // NEW: query tracking
    itemsQueryKey, currentId, relatedId,
    // getters
    count, isEmpty,
    // setters
    setProducts, setCurrent, setRelated, setSearchResults,
    setLoading, setSearching, setPagination,
    invalidate,

    queryCache,getCachedQuery,setCachedQuery,clearQueryCache,findInList
  }
})