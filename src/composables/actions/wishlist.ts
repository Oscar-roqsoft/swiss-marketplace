// composables/actions/wishlist.ts
import { useWishlistStore } from '@/stores/wishlist'
import { useAuthStore } from '@/stores/auth'
import { useNotify } from '@/composables/useNotify'
import { isFresh, CACHE_TTL } from '~/composables/utils/cache'
import {
  getMyWishlist as reqGet,
  toggleWishlist as reqToggle,
  addToWishlist as reqAdd,
  removeFromWishlist as reqRemove,
  clearWishlist as reqClear,
} from '~/composables/requests/wishlist'

export const useWishlistActions = () => {
  const wishlist = useWishlistStore()
  const auth = useAuthStore()
  const notify = useNotify()

  // ─── READ ────────────────────────────────────────────
  const fetchWishlist = async (opts: { force?: boolean } = {}) => {
    if (!auth.token) return { success: false }
  
    // ✅ Cache hit if we've ever fetched and it's still fresh —
    //    even an empty wishlist is a valid cached result.
    if (
      !opts.force &&
      wishlist.fetchedAt > 0 &&
      isFresh(wishlist.fetchedAt, CACHE_TTL.wishlist)
    ) {
      return { success: true, cached: true }
    }
  
    wishlist.setLoading(true)
    const res = await reqGet()
    if (res.success) {
      const w = res.data?.wishlist || {}
      wishlist.setFromAPI({
        products: w.products || [],
        productIds: w.productIds || [],
      })
    }
    wishlist.setLoading(false)
    return res
  }

  // ─── WRITE: toggle (optimistic, no full refetch) ────
  const toggle = async (product: any) => {
    if (!auth.token) {
      notify.error('Sign in to save items')
      await navigateTo('/login')
      return { success: false }
    }

    const wasIn = wishlist.has(product.id)

    // 1. Optimistic
    if (wasIn) wishlist.removeLocal(product.id)
    else wishlist.addLocal(product)

    // 2. Sync
    const res = await reqToggle(product.id)
    if (!res.success) {
      // Roll back
      if (wasIn) wishlist.addLocal(product)
      else wishlist.removeLocal(product.id)
      notify.error(res.message || 'Wishlist failed')
      return res
    }

    // 3. Sync state with server's `added` flag (in case it disagrees)
    const added = res.data?.added
    if (typeof added === 'boolean') {
      if (added && !wishlist.has(product.id)) wishlist.addLocal(product)
      if (!added && wishlist.has(product.id)) wishlist.removeLocal(product.id)
    }

    wishlist.fetchedAt = Date.now()
    notify.success(added ? 'Added to wishlist' : 'Removed from wishlist')
    return res
  }

  // ─── WRITE: explicit add / remove (optimistic) ──────
  const add = async (product: any) => {
    if (!auth.token) {
      notify.error('Sign in to save items')
      return { success: false }
    }
    const already = wishlist.has(product.id)
    if (!already) wishlist.addLocal(product)

    const res = await reqAdd(product.id)
    if (!res.success && !already) {
      wishlist.removeLocal(product.id)
      notify.error(res.message || 'Could not add')
    } else if (res.success) {
      wishlist.fetchedAt = Date.now()
    }
    return res
  }

  const remove = async (productOrId: any) => {
    const id = typeof productOrId === 'string' ? productOrId : productOrId.id
    const snapshot = wishlist.products.find((p: any) => p.id === id) || null
    if (!snapshot) return { success: true }

    wishlist.removeLocal(id)
    const res = await reqRemove(id)
    if (!res.success) {
      wishlist.addLocal(snapshot)
      notify.error(res.message || 'Could not remove')
    } else {
      wishlist.fetchedAt = Date.now()
    }
    return res
  }

  const clear = async () => {
    const snapProducts = [...wishlist.products]
    const snapIds = [...wishlist.productIds]
    wishlist.reset()
    const res = await reqClear()
    if (!res.success) {
      wishlist.setFromAPI({ products: snapProducts, productIds: snapIds })
      notify.error(res.message || 'Could not clear wishlist')
    } else {
      notify.success('Wishlist cleared')
    }
    return res
  }

  return { fetchWishlist, toggle, add, remove, clear }
}