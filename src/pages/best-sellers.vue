<script setup>
import { computed } from 'vue'
import { Star } from 'lucide-vue-next'
import { useProductsStore } from '@/stores/products'
import { useProductsActions } from '@/composables/actions/products'

const productsStore = useProductsStore()
const productsActions = useProductsActions()

onMounted(() => {
  // Same query key as shop/category/home → cached hit if already loaded
  if (!productsStore.items.length) {
    productsActions.fetchProducts({ limit: 1000, page: 1 }).catch(() => {})
  }
})
const bestSellers = computed(() =>
  productsStore.items
    .filter((p) => p.isBestSeller && p.oldPrice)
    .sort((a, b) => {
      const da = (a.oldPrice - a.price) / a.oldPrice
      const db = (b.oldPrice - b.price) / b.oldPrice
      return db - da
    })
)
</script>

<template>
  <ProductCollection
    title="Best Sellers"
    subtitle="Most-loved products by our customers"
    :icon="Star"
    accent-color="#F59E0B"
    :products="bestSellers"
    default-sort="rating"
  />
</template>