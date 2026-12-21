// stores/categories.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Category {
  id: string
  slug: string
  name: string
  tagline: string
  icon: string
  image: string
  order: number
  count: number
}

export const useCategoriesStore = defineStore('categories', () => {
  const categories = ref<Category[]>([])
  const loading = ref(false)
  const fetchedAt = ref(0)

  const count = computed(() => categories.value.length)
  const isEmpty = computed(() => categories.value.length === 0)

  const setCategories = (list: Category[]) => {
    categories.value = list
    fetchedAt.value = Date.now()
  }

  const setLoading = (v: boolean) => { loading.value = v }
  const invalidate = () => { fetchedAt.value = 0 }

  const getBySlug = (slug: string) =>
    categories.value.find((c) => c.slug === slug)

  return {
    categories, loading, fetchedAt,
    count, isEmpty,
    setCategories, setLoading, invalidate,
    getBySlug,
  }
})