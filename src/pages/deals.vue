<script setup>
import { computed, onMounted } from 'vue'
import { Percent } from 'lucide-vue-next'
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

const deals = computed(() =>
  productsStore.items
    .filter((p) => p.isDeal && p.oldPrice)
    .sort((a, b) => {
      const da = (a.oldPrice - a.price) / a.oldPrice
      const db = (b.oldPrice - b.price) / b.oldPrice
      return db - da
    })
)
</script>

<template>
  <ProductCollection
    title="Today's Deals"
    subtitle="Limited-time discounts on selected products"
    :icon="Percent"
    accent-color="#EF4444"
    :products="deals"
    default-sort="featured"
  />
</template>