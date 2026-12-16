// stores/cart.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface CartItem {
  id: number
  name: string
  price: number
  image: string
  quantity: number
  color?: string
  size?: string | null
}

export const useCartStore = defineStore('cart', () => {

  // ===== State =====
  const items = ref<CartItem[]>([])
  const isOpen = ref(false)

  // ===== Getters =====
  const count = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  const isEmpty = computed(() => items.value.length === 0)

  // ===== Helpers =====
  const findItem = (id: number, color?: string, size?: string | null) =>
    items.value.find(
      (i) => i.id === id && i.color === color && i.size === size
    )

  // ===== Actions =====
  function add(item: Omit<CartItem, 'quantity'>, quantity = 1) {
    const existing = findItem(item.id, item.color, item.size)
    if (existing) {
      existing.quantity += quantity
    } else {
      items.value.push({ ...item, quantity })
    }
    isOpen.value = true
  }

  function remove(id: number, color?: string, size?: string | null) {
    items.value = items.value.filter(
      (i) => !(i.id === id && i.color === color && i.size === size)
    )
  }

  function updateQuantity(
    id: number,
    quantity: number,
    color?: string,
    size?: string | null
  ) {
    const item = findItem(id, color, size)
    if (!item) return
    if (quantity <= 0) {
      remove(id, color, size)
    } else {
      item.quantity = quantity
    }
  }

  function clear() {
    items.value = []
  }

  function open()   { isOpen.value = true }
  function close()  { isOpen.value = false }
  function toggle() { isOpen.value = !isOpen.value }

  // ===== Public API =====
  return {
    // state
    items,
    isOpen,
    // getters
    count,
    subtotal,
    isEmpty,
    // actions
    add,
    remove,
    updateQuantity,
    clear,
    open,
    close,
    toggle
  }
})