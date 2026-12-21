// stores/reviews.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Review {
  id: string
  productId: string
  name: string
  initials: string
  date: string
  rating: number
  verified: boolean
  title: string
  body: string
  helpful: number
  product?: any
}

export const useReviewsStore = defineStore('reviews', () => {
  const reviews = ref<Review[]>([])
  const myReviews = ref<Review[]>([])
  const distribution = ref<Record<number, number>>({ 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 })
  const total = ref(0)
  const loading = ref(false)

  const setFromAPI = (data: {
    reviews: Review[]
    total: number
    distribution: Record<number, number>
  }) => {
    reviews.value = data.reviews
    total.value = data.total
    distribution.value = data.distribution
  }

  const setMyReviews = (list: Review[]) => { myReviews.value = list }
  const setLoading = (v: boolean) => { loading.value = v }

  const bumpHelpful = (id: string, newCount: number) => {
    const r = reviews.value.find((x) => x.id === id)
    if (r) r.helpful = newCount
  }

  return {
    reviews, myReviews, distribution, total, loading,
    setFromAPI, setMyReviews, setLoading, bumpHelpful,
  }
})