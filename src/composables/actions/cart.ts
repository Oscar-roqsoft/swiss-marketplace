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

// Debounce map — one timer per product line
const qtyTimers = new Map<string, ReturnType<typeof setTimeout>>()
const lineKey = (id: string, color?: string | null, size?: string | null) =>
  `${id}::${color ?? ''}::${size ?? ''}`

export const useCartActions = () => {
  const cart = useCartStore()
  const auth = useAuthStore()
  const notify = useNotify()

  // ─── READ ────────────────────────────────────────────
  const fetchCart = async (opts: { force?: boolean } = {}) => {
    if (!auth.token) return { success: false }

    if (
      !opts.force &&
      cart.items.length > 0 &&
      isFresh(cart.fetchedAt, CACHE_TTL.cart)
    ) {
      return { success: true, cached: true }
    }

    cart.setLoading(true)
    const res = await reqGet()
    if (res.success) {
      cart.setFromAPI(res.data?.cart || { items: [], count: 0, subtotal: 0 })
    }
    cart.setLoading(false)
    return res
  }

  // ─── WRITE: add ──────────────────────────────────────
  const add = async (product: any, quantity = 1, opts: { open?: boolean } = {}) => {
    if (!auth.token) {
      notify.error('Please sign in to add to cart')
      await navigateTo('/login')
      return { success: false }
    }

    const color = product.color ?? null
    const size = product.size ?? null

    // 1. Snapshot for rollback
    const snap = cart.snapshot()

    // 2. Optimistic update
    cart.upsert(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        stock: product.stock,
      },
      quantity,
      color,
      size
    )
    if (opts.open !== false) cart.open()

    // 3. Background sync
    const res = await reqAdd({ productId: product.id, quantity, color, size })
    if (!res.success) {
      cart.restore(snap)
      notify.error(res.message || 'Could not add to cart')
      return res
    }

    // 4. Refresh fetchedAt only — don't overwrite with server response
    cart.setFromAPI(res.data?.cart ?? {
      items: cart.items,
      count: cart.count,
      subtotal: cart.subtotal,
    })
    return res
  }

  // ─── WRITE: quantity (debounced) ─────────────────────
  const updateQuantity = async (
    productId: string,
    quantity: number,
    color?: string | null,
    size?: string | null
  ) => {
    const colorNorm = color ?? null
    const sizeNorm = size ?? null
    const key = lineKey(productId, colorNorm, sizeNorm)

    // 1. Optimistic update immediately — the UI is instant
    cart.setQuantity(productId, quantity, colorNorm, sizeNorm)

    // 2. Coalesce rapid clicks into a single API call
    if (qtyTimers.has(key)) clearTimeout(qtyTimers.get(key)!)
    qtyTimers.set(
      key,
      setTimeout(async () => {
        qtyTimers.delete(key)
        // Take the *latest* quantity from the store — not the arg from
        // the first click — so 1→2→3→4 sends 4, not 2
        const current = cart.items.find(
          (i) =>
            i.id === productId &&
            (i.color ?? null) === colorNorm &&
            (i.size ?? null) === sizeNorm
        )
        if (!current) return

        const snap = cart.snapshot()
        const res = await reqUpdate({
          productId,
          quantity: current.quantity,
          color: colorNorm,
          size: sizeNorm,
        })
        if (!res.success) {
          cart.restore(snap)
          notify.error(res.message || 'Could not update quantity')
        } else {
          cart.setFromAPI(res.data?.cart ?? {
            items: cart.items,
            count: cart.count,
            subtotal: cart.subtotal,
          })
        }
      }, 250)
    )

    return { success: true }
  }

  // ─── WRITE: remove ───────────────────────────────────
  const remove = async (productId: string, color?: string | null, size?: string | null) => {
    const colorNorm = color ?? null
    const sizeNorm = size ?? null

    const snap = cart.snapshot()
    cart.removeLine(productId, colorNorm, sizeNorm)

    const res = await reqRemove({ productId, color: colorNorm, size: sizeNorm })
    if (!res.success) {
      cart.restore(snap)
      notify.error(res.message || 'Could not remove item')
      return res
    }

    cart.setFromAPI(res.data?.cart ?? {
      items: cart.items,
      count: cart.count,
      subtotal: cart.subtotal,
    })
    return res
  }

  const clear = async () => {
    const snap = cart.snapshot()
    cart.reset()
    const res = await reqClear()
    if (!res.success) {
      cart.restore(snap)
      notify.error(res.message || 'Could not clear cart')
    }
    return res
  }

  return { fetchCart, add, updateQuantity, remove, clear }
}