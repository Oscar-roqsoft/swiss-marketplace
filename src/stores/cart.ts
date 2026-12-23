// stores/cart.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface CartItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
  color?: string | null
  size?: string | null
  stock?: number
  priceChanged?: boolean
}

export const useCartStore = defineStore('cart', () => {
  // ─── State ──────────────────────────────────────────
  const items = ref<CartItem[]>([])
  const count = ref(0)
  const subtotal = ref(0)
  const isOpen = ref(false)
  const loading = ref(false)
  const fetchedAt = ref(0)

  // ─── Getters ────────────────────────────────────────
  const isEmpty = computed(() => items.value.length === 0)

  // ─── Derived-field recompute ────────────────────────
  const recompute = () => {
    count.value = items.value.reduce((n, i) => n + i.quantity, 0)
    subtotal.value = items.value.reduce((s, i) => s + i.price * i.quantity, 0)
  }

  // ─── Setters ────────────────────────────────────────
  const setFromAPI = (data: any) => {
    items.value = data?.items || []
    count.value = data?.count || 0
    subtotal.value = data?.subtotal || 0
    fetchedAt.value = Date.now()
  }

  const setLoading = (v: boolean) => { loading.value = v }
  const open = () => { isOpen.value = true }
  const close = () => { isOpen.value = false }
  const toggle = () => { isOpen.value = !isOpen.value }
  const reset = () => {
    items.value = []
    count.value = 0
    subtotal.value = 0
    fetchedAt.value = 0
  }

  // ─── Optimistic mutators ────────────────────────────
  const snapshot = () => JSON.parse(JSON.stringify(items.value)) as CartItem[]

  const restore = (snap: CartItem[]) => {
    items.value = snap
    recompute()
  }

  const _find = (
    id: string,
    color?: string | null,
    size?: string | null
  ) =>
    items.value.find(
      (i) =>
        i.id === id &&
        (i.color ?? null) === (color ?? null) &&
        (i.size ?? null) === (size ?? null)
    )

  const upsert = (
    product: { id: string; name: string; price: number; image: string; stock?: number },
    quantity: number,
    color?: string | null,
    size?: string | null
  ) => {
    const existing = _find(product.id, color, size)
    if (existing) {
      existing.quantity += quantity
      if (existing.quantity < 1) existing.quantity = 1
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: Math.max(1, quantity),
        color: color ?? null,
        size: size ?? null,
        stock: product.stock,
      })
    }
    recompute()
  }

  const setQuantity = (
    id: string,
    quantity: number,
    color?: string | null,
    size?: string | null
  ) => {
    const it = _find(id, color, size)
    if (!it) return
    it.quantity = Math.max(1, quantity)
    recompute()
  }

  const removeLine = (
    id: string,
    color?: string | null,
    size?: string | null
  ) => {
    items.value = items.value.filter(
      (i) =>
        !(
          i.id === id &&
          (i.color ?? null) === (color ?? null) &&
          (i.size ?? null) === (size ?? null)
        )
    )
    recompute()
  }

  return {
    // state
    items, count, subtotal, isOpen, loading, fetchedAt,
    // getters
    isEmpty,
    // setters
    setFromAPI, setLoading, open, close, toggle, reset,
    // optimistic
    snapshot, restore, upsert, setQuantity, removeLine,
  }
})