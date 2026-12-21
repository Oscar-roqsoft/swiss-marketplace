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

  const fetchWishlist = async (opts: { force?: boolean } = {}) => {
    if (!auth.token) return { success: false }

    if (
      !opts.force &&
      wishlist.productIds.length > 0 &&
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

  const toggle = async (product: any) => {
    if (!auth.token) {
      notify.error('Sign in to save items')
      await navigateTo('/login')
      return { success: false }
    }

    const res = await reqToggle(product.id)
    if (res.success) {
      const wasAdded = res.data?.added
      notify.success(wasAdded ? 'Added to wishlist' : 'Removed from wishlist')
      // Force refetch to update full product data
      await fetchWishlist({ force: true })
    } else {
      notify.error(res.message || 'Wishlist failed')
    }
    return res
  }

  const add = async (productId: string) => {
    const res = await reqAdd(productId)
    if (res.success) await fetchWishlist({ force: true })
    return res
  }

  const remove = async (productId: string) => {
    const res = await reqRemove(productId)
    if (res.success) await fetchWishlist({ force: true })
    return res
  }

  const clear = async () => {
    const res = await reqClear()
    if (res.success) {
      wishlist.reset()
      notify.success('Wishlist cleared')
    }
    return res
  }

  return { fetchWishlist, toggle, add, remove, clear }
}