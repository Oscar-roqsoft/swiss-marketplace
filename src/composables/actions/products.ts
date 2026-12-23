// composables/actions/products.ts
import { useProductsStore } from '@/stores/products'
import { useNotify } from '@/composables/useNotify'
import { isFresh, CACHE_TTL } from '~/composables/utils/cache'
import {
  getAllProducts as reqGetAll,
  getProductById as reqGetById,
  getProductBySku as reqGetBySku,
  getRelatedProducts as reqGetRelated,
  searchProducts as reqSearch,
  createProduct as reqCreate,
  updateProduct as reqUpdate,
  deleteProduct as reqDelete,
  updateStock as reqUpdateStock,
} from '~/composables/requests/products'

/**
 * Build a stable string key from a query object.
 * Filters out undefined/null/empty values so { page: 1, sort: 'x' } and
 * { sort: 'x', page: 1 } produce the same key.
 */
const buildQueryKey = (query: Record<string, any>): string => {
  const cleaned: Record<string, any> = {}
  Object.keys(query)
    .sort()
    .forEach((k) => {
      const v = query[k]
      if (v !== undefined && v !== null && v !== '') {
        cleaned[k] = v
      }
    })
  return JSON.stringify(cleaned)
}

export const useProductsActions = () => {
  const products = useProductsStore()
  const notify = useNotify()

  // ─── List — cache-aware + signature-aware ────────────
  const fetchProducts = async (
    query: Record<string, any> = {},
    opts: { force?: boolean } = {}
  ) => {
    const queryKey = buildQueryKey(query)
  
    // ✅ Check the multi-query cache first
    if (!opts.force) {
      const cached = products.getCachedQuery(queryKey)
      if (cached && isFresh(cached.fetchedAt, CACHE_TTL.products)) {
        products.setProducts(cached.items, queryKey)
        products.setPagination(cached.pagination)
        return { success: true, data: { products: cached.items }, cached: true }
      }
    }
  
    products.setLoading(true)
    const res = await reqGetAll(query)
  
    if (res.success) {
      const d = res.data || {}
      const items = d.products || []
      const pagination = {
        total: d.total || 0,
        page: d.page || 1,
        pages: d.pages || 1,
        limit: d.limit || 12,
      }
  
      products.setProducts(items, queryKey)
      products.setPagination(pagination)
  
      // Save into multi-query cache
      products.setCachedQuery(queryKey, { items, pagination })
    } else {
      console.log(res.message || 'Failed to load products')
    }
  
    products.setLoading(false)
    return res
  }

  // ─── Single product — cache-aware by id ──────────────
  const fetchProduct = async (
    id: string,
    opts: { force?: boolean } = {}
  ) => {
    // ✅ Cache hit: same product, fresh data
    if (
      !opts.force &&
      products.currentId === id &&
      products.current &&
      isFresh(products.currentFetchedAt, CACHE_TTL.product)
    ) {
      return { success: true, data: { product: products.current }, cached: true }
    }

    products.setLoading(true)
    const res = await reqGetById(id)

    if (res.success) {
      products.setCurrent(res.data?.product || null, id)
    } else {
      products.setCurrent(null, '')
    }

    products.setLoading(false)
    return res
  }

  const fetchProductBySku = async (sku: string) => {
    const res = await reqGetBySku(sku)
    if (res.success) products.setCurrent(res.data?.product || null, sku)
    return res
  }

  // composables/actions/products.ts — add this method

const getOrFetchProduct = async (
    id: string,
    opts: { force?: boolean } = {}
  ) => {
    // 1. Check `current` — the product page's dedicated slot
    if (
      !opts.force &&
      products.currentId === id &&
      products.current &&
      isFresh(products.currentFetchedAt, CACHE_TTL.product)
    ) {
      return { success: true, data: { product: products.current }, cached: true }
    }
  
    // 2. Check `items` list — the shop page already has products
    //    If it's there AND the list is fresh → use it without a network call
    if (!opts.force && isFresh(products.itemsFetchedAt, CACHE_TTL.products)) {
      const fromList = products.findInList(id)
      if (fromList) {
        // Promote to `current` so subsequent reads are fast
        products.setCurrent(fromList, id)
        return { success: true, data: { product: fromList }, cached: true }
      }
    }
  
    // 3. Nothing in cache — fetch from API
    products.setLoading(true)
    const res = await reqGetById(id)
  
    if (res.success) {
      products.setCurrent(res.data?.product || null, id)
    } else {
      products.setCurrent(null, '')
    }
  
    products.setLoading(false)
    return res
  }
  
 

  // ─── Related — cache-aware by id ─────────────────────
  const fetchRelated = async (
    id: string,
    limit = 4,
    opts: { force?: boolean } = {}
  ) => {
    // ✅ Cache hit: same product's related list, fresh
    if (
      !opts.force &&
      products.relatedId === id &&
      products.related.length > 0 &&
      isFresh(products.relatedFetchedAt, CACHE_TTL.product)
    ) {
      return { success: true, data: { products: products.related }, cached: true }
    }

    const res = await reqGetRelated(id, limit)
    if (res.success) products.setRelated(res.data?.products || [], id)
    return res
  }

  // ─── Search — cached per query string ────────────────
  // Simple in-memory map: query → { results, fetchedAt }
  const searchCache = new Map<string, { results: any[]; fetchedAt: number }>()

  const search = async (q: string, limit = 20) => {
    const key = `${q.trim().toLowerCase()}|${limit}`
    const cached = searchCache.get(key)

    // ✅ Cache hit: same search term within TTL
    if (cached && isFresh(cached.fetchedAt, CACHE_TTL.products)) {
      products.setSearchResults(cached.results)
      return { success: true, data: { products: cached.results }, cached: true }
    }

    products.setSearching(true)
    const res = await reqSearch(q, limit)

    if (res.success) {
      const results = res.data?.products || []
      products.setSearchResults(results)
      searchCache.set(key, { results, fetchedAt: Date.now() })

      // Keep the map small (LRU-ish: evict oldest if > 20 entries)
      if (searchCache.size > 20) {
        const firstKey = searchCache.keys().next().value
        if (firstKey) searchCache.delete(firstKey)
      }
    }

    products.setSearching(false)
    return res
  }

  // ─── Admin ───────────────────────────────────────────
  const createProduct = async (payload: any) => {
    const res = await reqCreate(payload)
    if (res.success) {
      notify.success('Product created')
      products.invalidate()
      searchCache.clear()
    } else {
      notify.error(res.message || 'Failed to create product')
    }
    return res
  }

  const updateProduct = async (id: string, payload: any) => {
    const res = await reqUpdate(id, payload)
    if (res.success) {
      notify.success('Product updated')
      products.invalidate()
      searchCache.clear()
    } else {
        console.log(res.message || 'Failed to update product')
    }
    return res
  }

  const deleteProduct = async (id: string) => {
    const res = await reqDelete(id)
    if (res.success) {
      notify.success('Product deleted')
      products.invalidate()
      searchCache.clear()
    } else {
      notify.error(res.message || 'Delete failed')
    }
    return res
  }

  const updateStock = async (id: string, payload: { delta?: number; set?: number }) => {
    const res = await reqUpdateStock(id, payload)
    if (res.success) {
      notify.success('Stock updated')
      products.invalidate()
    } else {
      notify.error(res.message || 'Stock update failed')
    }
    return res
  }

  return {
    fetchProducts,
    fetchProduct,
    getOrFetchProduct,
    fetchProductBySku,
    fetchRelated,
    search,
    createProduct,
    updateProduct,
    deleteProduct,
    updateStock,
  }
}