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

export const useProductsActions = () => {
  const products = useProductsStore()
  const notify = useNotify()

  // ─── List — cache-aware ─────────────────────────────
  const fetchProducts = async (
    query: Record<string, any> = {},
    opts: { force?: boolean } = {}
  ) => {
    // Skip if we have fresh data AND no explicit filters changed
    const hasFilters = Object.keys(query).length > 0

    if (
      !opts.force &&
      !hasFilters &&
      products.items.length > 0 &&
      isFresh(products.itemsFetchedAt, CACHE_TTL.products)
    ) {
      return { success: true, data: { products: products.items }, cached: true }
    }

    products.setLoading(true)
    const res = await reqGetAll(query)

    if (res.success) {
      const d = res.data || {}
      products.setProducts(d.products || [])
      products.setPagination({
        total: d.total || 0,
        page: d.page || 1,
        pages: d.pages || 1,
        limit: d.limit || 12,
      })
    } else {
      notify.error(res.message || 'Failed to load products')
    }

    products.setLoading(false)
    return res
  }

  // ─── Single product — cache-aware ───────────────────
  const fetchProduct = async (
    id: string,
    opts: { force?: boolean } = {}
  ) => {
    // If same product already loaded and fresh → return cached
    if (
      !opts.force &&
      products.current?.id === id &&
      isFresh(products.currentFetchedAt, CACHE_TTL.product)
    ) {
      return { success: true, data: { product: products.current }, cached: true }
    }

    products.setLoading(true)
    const res = await reqGetById(id)

    if (res.success) {
      products.setCurrent(res.data?.product || null)
    } else {
      products.setCurrent(null)
    }

    products.setLoading(false)
    return res
  }

  const fetchProductBySku = async (sku: string) => {
    const res = await reqGetBySku(sku)
    if (res.success) products.setCurrent(res.data?.product || null)
    return res
  }

  // ─── Related — cache-aware ──────────────────────────
  const fetchRelated = async (
    id: string,
    limit = 4,
    opts: { force?: boolean } = {}
  ) => {
    if (
      !opts.force &&
      products.current?.id === id &&
      products.related.length > 0 &&
      isFresh(products.relatedFetchedAt, CACHE_TTL.product)
    ) {
      return { success: true, data: { products: products.related }, cached: true }
    }

    const res = await reqGetRelated(id, limit)
    if (res.success) products.setRelated(res.data?.products || [])
    return res
  }

  // ─── Search — no cache (queries are unique) ─────────
  const search = async (q: string, limit = 20) => {
    products.setSearching(true)
    const res = await reqSearch(q, limit)
    if (res.success) products.setSearchResults(res.data?.products || [])
    products.setSearching(false)
    return res
  }

  // ─── Admin — always force (no cache) ────────────────
  const createProduct = async (payload: any) => {
    const res = await reqCreate(payload)
    if (res.success) {
      notify.success('Product created')
      products.invalidate()  // clear cache after mutation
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
    } else {
      notify.error(res.message || 'Failed to update product')
    }
    return res
  }

  const deleteProduct = async (id: string) => {
    const res = await reqDelete(id)
    if (res.success) {
      notify.success('Product deleted')
      products.invalidate()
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
    fetchProductBySku,
    fetchRelated,
    search,
    createProduct,
    updateProduct,
    deleteProduct,
    updateStock,
  }
}