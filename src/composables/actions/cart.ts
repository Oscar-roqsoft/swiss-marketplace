// composables/actions/cart.ts
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'
import { useNotify } from '@/composables/useNotify'
import { isFresh, CACHE_TTL } from '~/composables/utils/cache'
import {
  getMyCart as reqGet,
  addToCart as reqAdd,
  updateCartItem as reqUpdate,
  removeFromCart as reqRemove,
  clearCart as reqClear,
} from '~/composables/requests/cart'

export const useCartActions = () => {
  const cart = useCartStore()
  const auth = useAuthStore()
  const notify = useNotify()

  const fetchCart = async (opts: { force?: boolean } = {}) => {
    if (!auth.token) return { success: false }

    if (
      !opts.force &&
      cart.items.length > 0 &&
      isFresh(cart.fetchedAt, CACHE_TTL.cart)
    ) {
      return { success: true, data: { cart: { items: cart.items, count: cart.count, subtotal: cart.subtotal } }, cached: true }
    }

    cart.setLoading(true)
    const res = await reqGet()
    if (res.success) {
      cart.setFromAPI(res.data?.cart || { items: [], count: 0, subtotal: 0 })
    }
    cart.setLoading(false)
    return res
  }

  const add = async (product: any, quantity = 1) => {
    if (!auth.token) {
      notify.error('Please sign in to add to cart')
      await navigateTo('/login')
      return { success: false }
    }

    const res = await reqAdd({
      productId: product.id,
      quantity,
      color: product.color || null,
      size: product.size || null,
    })

    if (res.success) {
      cart.setFromAPI(res.data?.cart)
      cart.open()
    } else {
      notify.error(res.message || 'Could not add to cart')
    }
    return res
  }

  const updateQuantity = async (
    productId: string,
    quantity: number,
    color?: string | null,
    size?: string | null
  ) => {
    const res = await reqUpdate({ productId, quantity, color: color || null, size: size || null })
    if (res.success) cart.setFromAPI(res.data?.cart)
    return res
  }

  const remove = async (productId: string, color?: string | null, size?: string | null) => {
    const res = await reqRemove({ productId, color: color || null, size: size || null })
    if (res.success) cart.setFromAPI(res.data?.cart)
    return res
  }

  const clear = async () => {
    const res = await reqClear()
    if (res.success) cart.setFromAPI(res.data?.cart)
    return res
  }

  return { fetchCart, add, updateQuantity, remove, clear }
}