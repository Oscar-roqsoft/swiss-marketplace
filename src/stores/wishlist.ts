// stores/wishlist.ts
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export interface WishlistItem {
  id: number
  name: string
  price: number
  oldPrice?: number
  rating: number
  reviews: number
  image: string
  badge?: string
}

const STORAGE_KEY = 'emox-wishlist'

export const useWishlistStore = defineStore('wishlist', () => {

  // ===== State =====
  const items = ref<WishlistItem[]>([])

  // ===== Getters =====
  const count = computed(() => items.value.length)
  const isEmpty = computed(() => items.value.length === 0)

  // ===== Helpers =====
  const has = (id: number) => items.value.some(i => i.id === id)

  // ===== Actions =====
  function add(product: WishlistItem) {
    if (has(product.id)) return
    items.value.push(product)
  }

  function remove(id: number) {
    items.value = items.value.filter(i => i.id !== id)
  }

  function toggle(product: WishlistItem) {
    if (has(product.id)) remove(product.id)
    else add(product)
  }

  function clear() {
    items.value = []
  }

  // ===== Persistence (localStorage) =====
  function load() {
    if (typeof window === 'undefined') return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) items.value = JSON.parse(raw)
    } catch (e) {
      console.warn('Failed to load wishlist', e)
    }
  }

  function save() {
    if (typeof window === 'undefined') return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
    } catch (e) {
      console.warn('Failed to save wishlist', e)
    }
  }

  // Auto-persist on any change
  watch(items, save, { deep: true })

  // Auto-load on store init
  load()

  // ===== Public API =====
  return {
    // state
    items,
    // getters
    count,
    isEmpty,
    // helpers
    has,
    // actions
    add,
    remove,
    toggle,
    clear
  }
})