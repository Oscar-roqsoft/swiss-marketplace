// stores/reviews.ts
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export interface Review {
  id: number
  productId: number
  userId: number
  name: string
  initials: string
  color: string
  date: string          // ISO
  rating: number
  verified: boolean
  title: string
  body: string
  helpful: number
}

const STORAGE_KEY = 'emox-reviews'

export const useReviewsStore = defineStore('reviews', () => {

  // ===== State =====
  const reviews = ref<Review[]>([])

  // ===== Getters =====
  const byProduct = (productId: number) =>
    reviews.value.filter(r => r.productId === productId)

  const countFor = (productId: number) => byProduct(productId).length

  const averageFor = (productId: number) => {
    const list = byProduct(productId)
    if (list.length === 0) return 0
    return list.reduce((s, r) => s + r.rating, 0) / list.length
  }

  // ===== Actions =====
  function add(review: Omit<Review, 'id' | 'date'>) {
    reviews.value.unshift({
      ...review,
      id: Date.now(),
      date: new Date().toISOString()
    })
  }

  function remove(id: number) {
    reviews.value = reviews.value.filter(r => r.id !== id)
  }

  function markHelpful(id: number) {
    const r = reviews.value.find(r => r.id === id)
    if (r) r.helpful++
  }

  // ===== Persistence =====
  function load() {
    if (typeof window === 'undefined') return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) reviews.value = JSON.parse(raw)
    } catch (e) { /* ignore */ }
  }

  function save() {
    if (typeof window === 'undefined') return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews.value))
    } catch (e) { /* ignore */ }
  }

  watch(reviews, save, { deep: true })
  load()

  return {
    reviews,
    byProduct,
    countFor,
    averageFor,
    add,
    remove,
    markHelpful
  }
})