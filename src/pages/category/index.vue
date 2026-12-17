<script setup>
import { computed } from 'vue'
import { ChevronRight, Search, ArrowRight, Package } from 'lucide-vue-next'
import { CATEGORIES } from '@/composables/utils/categories'

// ===== Mock product catalog (shared source of truth) =====
const allProducts = ref([
  { id: 1,  name: 'Wireless Bluetooth Earbuds', price: 42500,  oldPrice: 55000,  rating: 4.8, reviews: 120, category: 'electronics', image: '/images/products/earbuds.jpg',  badge: 'Best Seller' },
  { id: 2,  name: 'Smart Watch Series 8',       price: 65000,  oldPrice: 80000,  rating: 4.7, reviews: 89,  category: 'electronics', image: '/images/products/watch.jpg',    badge: 'Popular' },
  { id: 3,  name: 'Laptop Backpack',            price: 35000,  oldPrice: 45000,  rating: 4.6, reviews: 64,  category: 'fashion',     image: '/images/products/backpack.jpg', badge: '' },
  { id: 4,  name: 'Premium Running Shoes',      price: 48000,  oldPrice: 60000,  rating: 4.9, reviews: 156, category: 'sports',      image: '/images/products/shoes.jpg',    badge: 'Hot' },
  { id: 5,  name: 'Digital Camera',             price: 185000, oldPrice: 220000, rating: 4.8, reviews: 45,  category: 'electronics', image: '/images/products/camera.jpg',   badge: '' },
  { id: 6,  name: 'Bluetooth Speaker',          price: 28000,  oldPrice: 35000,  rating: 4.5, reviews: 72,  category: 'electronics', image: '/images/products/speaker.jpg',  badge: '' },
  { id: 7,  name: 'Minimalist Desk Lamp',       price: 18500,  oldPrice: 24000,  rating: 4.4, reviews: 33,  category: 'home-living', image: '/images/products/lamp.jpg',     badge: '' },
  { id: 8,  name: 'Leather Wallet',             price: 15000,  oldPrice: 20000,  rating: 4.6, reviews: 41,  category: 'fashion',     image: '/images/products/wallet.jpg',   badge: '' },
  { id: 9,  name: 'Yoga Mat Pro',               price: 22000,  oldPrice: 30000,  rating: 4.7, reviews: 58,  category: 'sports',      image: '/images/products/yoga.jpg',     badge: '' },
  { id: 10, name: 'Ceramic Coffee Mug Set',     price: 12000,  oldPrice: 16000,  rating: 4.5, reviews: 27,  category: 'home-living', image: '/images/products/mugs.jpg',     badge: '' },
  { id: 11, name: 'Skincare Gift Set',          price: 32000,  oldPrice: 42000,  rating: 4.8, reviews: 92,  category: 'beauty',      image: '/images/products/skincare.jpg', badge: 'New' },
  { id: 12, name: 'Board Game: Strategy',       price: 25000,  oldPrice: 32000,  rating: 4.7, reviews: 63,  category: 'toys',        image: '/images/products/boardgame.jpg', badge: '' }
])


// ===== Category counts =====
const categoriesWithCounts = computed(() => {
  return CATEGORIES.map(cat => ({
    ...cat,
    count: allProducts.value.filter(p => p.category === cat.slug).length
  }))
})

// ===== Featured/top categories =====
const topCategories = computed(() =>
  categoriesWithCounts.value
    .filter(c => c.count > 0)
    .sort((a, b) => b.count - a.count)
)

const otherCategories = computed(() =>
  categoriesWithCounts.value.filter(c => c.count === 0)
)
</script>

<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-8 sm:px-6 lg:px-10 lg:py-10 dark:bg-[#080B14]">
    <div class="mx-auto max-w-[1600px]">

      <!-- ===== Breadcrumb ===== -->
      <nav class="mb-6 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
        <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
        <ChevronRight class="h-3.5 w-3.5" />
        <span class="text-[#0F172A] dark:text-[#EDF1F7]">Categories</span>
      </nav>

      <!-- ===== Header ===== -->
      <div class="mb-10">
        <h1 class="text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] sm:text-[40px] dark:text-[#EDF1F7]">
          Browse categories
        </h1>
        <p class="mt-2 max-w-lg text-[15px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          Explore our full range of products across {{ CATEGORIES.length }} categories — from everyday essentials to specialty items.
        </p>
      </div>

      <!-- ===== Top categories (with products) ===== -->
      <section class="mb-14">
        <div class="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 class="text-[20px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
              Popular categories
            </h2>
            <p class="mt-1 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
              Most browsed by our customers
            </p>
          </div>

          <NuxtLink
            to="/shop"
            class="group inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-[#2563EB] transition hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#3B82F6]"
          >
            All products
            <ChevronRight class="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </NuxtLink>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <CategoryGridCard
            v-for="cat in topCategories"
            :key="cat.slug"
            :category="cat"
          />
        </div>
      </section>

      <!-- ===== Other categories (no products yet) ===== -->
      <section v-if="otherCategories.length > 0">
        <div class="mb-5">
          <h2 class="text-[20px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
            More categories
          </h2>
          <p class="mt-1 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
            Coming soon
          </p>
        </div>

        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <div
            v-for="cat in otherCategories"
            :key="cat.slug"
            class="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-white p-4 dark:border-[#2E3548] dark:bg-[#121621]"
          >
            <div
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F3F4F6] text-[#94A3B8] dark:bg-[#1B202E] dark:text-[#64748B]"
            >
              <component :is="cat.icon" class="h-[18px] w-[18px]" />
            </div>
            <div class="min-w-0">
              <p class="truncate text-[13px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                {{ cat.name }}
              </p>
              <p class="truncate text-[11px] text-[#94A3B8] dark:text-[#64748B]">
                {{ cat.tagline }}
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  </div>
</template>