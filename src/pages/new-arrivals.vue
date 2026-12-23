<script setup>
import { computed } from 'vue'
import { Sparkles } from 'lucide-vue-next'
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
const newArrivals = computed(() =>
  productsStore.items
    .filter((p) => p.isLatest && p.oldPrice)
    .sort((a, b) => {
      const da = (a.oldPrice - a.price) / a.oldPrice
      const db = (b.oldPrice - b.price) / b.oldPrice
      return db - da
    })
)

</script>

<template>
  <ProductCollection
    title="New Arrivals"
    subtitle="Fresh products just landed"
    :icon="Sparkles"
    accent-color="#8B5CF6"
    :products="newArrivals"
    default-sort="newest"
  />
</template>