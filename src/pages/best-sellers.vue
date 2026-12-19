<script setup>
import { computed } from 'vue'
import { Star } from 'lucide-vue-next'
import { PRODUCTS } from '@/composables/utils/products'
const bestSellers = computed(() =>
  PRODUCTS
    .filter(p => p.isBestSeller)
    .sort((a, b) => b.rating - a.rating)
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