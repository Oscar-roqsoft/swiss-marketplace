<script setup>
import { computed } from 'vue'
import { Percent } from 'lucide-vue-next'
import { PRODUCTS } from '@/composables/utils/products'

const deals = computed(() =>
  PRODUCTS
    .filter(p => p.isDeal && p.oldPrice)
    .sort((a, b) => {
      // Biggest discount first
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