// stores/wishlist.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useWishlistStore = defineStore('wishlist', () => {
  const products = ref<any[]>([])
  const productIds = ref<string[]>([])
  const loading = ref(false)
  const fetchedAt = ref(0)


  const count = computed(() => productIds.value.length)
  const isEmpty = computed(() => productIds.value.length === 0)

  const has = (id: string) => productIds.value.includes(id)


const setFromAPI = (data: { products: any[]; productIds: string[] }) => {
  products.value = data.products
  productIds.value = data.productIds
  fetchedAt.value = Date.now()   // ← new
}


  const setLoading = (v: boolean) => { loading.value = v }
  const reset = () => { products.value = []; productIds.value = [] }

  return {
    products, productIds, loading,
    count, isEmpty,
    has,
    setFromAPI, setLoading, reset,fetchedAt,
  }
})