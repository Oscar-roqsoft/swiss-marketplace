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

  // ─── Setters ────────────────────────────────────────

// In setFromAPI, set timestamp
const setFromAPI = (data: any) => {
  items.value = data.items || []
  count.value = data.count || 0
  subtotal.value = data.subtotal || 0
  fetchedAt.value = Date.now()   // ← new
}

  const setLoading = (v: boolean) => { loading.value = v }
  const open = () => { isOpen.value = true }
  const close = () => { isOpen.value = false }
  const toggle = () => { isOpen.value = !isOpen.value }
  const reset = () => {
    items.value = []
    count.value = 0
    subtotal.value = 0
  }

  return {
    items, count, subtotal, isOpen, loading, isEmpty,
    setFromAPI, setLoading,
    open, close, toggle, reset,fetchedAt,
  }
})