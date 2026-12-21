<script setup>
import { computed } from 'vue'
import { Sparkles } from 'lucide-vue-next'
import { PRODUCTS } from '@/composables/utils/products'

const newArrivals = computed(() =>
  PRODUCTS
    .filter(p => p.isLatest)
    .sort((a, b) => b.id - a.id)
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