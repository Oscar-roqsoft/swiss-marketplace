// stores/wishlist.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useWishlistStore = defineStore('wishlist', () => {
  // ─── State ──────────────────────────────────────────
  const products = ref<any[]>([])
  const productIds = ref<string[]>([])
  const loading = ref(false)
  const fetchedAt = ref(0)

  // ─── Getters ────────────────────────────────────────
  const count = computed(() => productIds.value.length)
  const isEmpty = computed(() => productIds.value.length === 0)

  // O(1) membership check
  const _idSet = computed(() => new Set(productIds.value))
  const has = (id: string) => _idSet.value.has(id)

  // ─── Setters ────────────────────────────────────────
  const setFromAPI = (data: { products: any[]; productIds: string[] }) => {
    products.value = data?.products || []
    productIds.value = data?.productIds || []
    fetchedAt.value = Date.now()
  }

  const setLoading = (v: boolean) => { loading.value = v }

  const reset = () => {
    products.value = []
    productIds.value = []
    fetchedAt.value = 0
  }

  // ─── Optimistic mutators ────────────────────────────
  const addLocal = (product: any) => {
    if (!product?.id) return
    if (productIds.value.includes(product.id)) return
    productIds.value.push(product.id)
    products.value.push(product)
  }

  const removeLocal = (id: string) => {
    productIds.value = productIds.value.filter((pid) => pid !== id)
    products.value = products.value.filter((p) => p?.id !== id)
  }

  return {
    // state
    products, productIds, loading, fetchedAt,
    // getters
    count, isEmpty, has,
    // setters
    setFromAPI, setLoading, reset,
    // optimistic
    addLocal, removeLocal,
  }
})