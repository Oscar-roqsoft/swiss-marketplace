<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import {
  Search, X, SlidersHorizontal, ChevronRight, Package,
  TrendingUp, Clock, ArrowRight, Sparkles
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()

// ===== Query from URL =====
const query = ref(String(route.query.q || ''))

// Keep URL in sync when query changes
watch(query, (v) => {
  if (String(route.query.q || '') !== v) {
    router.replace({ path: '/search', query: v ? { q: v } : {} })
  }
})

// Sync from URL when navigating externally
watch(() => route.query.q, (v) => {
  const next = String(v || '')
  if (next !== query.value) query.value = next
})

// ===== Product catalog (mock — replace with API) =====
const allProducts = ref([
  { id: 1,  name: 'Wireless Bluetooth Earbuds', brand: 'SoundCore',   price: 42500,  oldPrice: 55000,  rating: 4.8, reviews: 120, category: 'electronics', image: '/images/products/earbuds.jpg',  badge: 'Best Seller' },
  { id: 2,  name: 'Smart Watch Series 8',       brand: 'FitTech',     price: 65000,  oldPrice: 80000,  rating: 4.7, reviews: 89,  category: 'electronics', image: '/images/products/watch.jpg',    badge: 'Popular' },
  { id: 3,  name: 'Laptop Backpack',            brand: 'UrbanCarry',  price: 35000,  oldPrice: 45000,  rating: 4.6, reviews: 64,  category: 'fashion',     image: '/images/products/backpack.jpg', badge: '' },
  { id: 4,  name: 'Premium Running Shoes',      brand: 'StridePro',   price: 48000,  oldPrice: 60000,  rating: 4.9, reviews: 156, category: 'sports',      image: '/images/products/shoes.jpg',    badge: 'Hot' },
  { id: 5,  name: 'Digital Camera',             brand: 'Lumina',      price: 185000, oldPrice: 220000, rating: 4.8, reviews: 45,  category: 'electronics', image: '/images/products/camera.jpg',   badge: '' },
  { id: 6,  name: 'Bluetooth Speaker',          brand: 'SoundCore',   price: 28000,  oldPrice: 35000,  rating: 4.5, reviews: 72,  category: 'electronics', image: '/images/products/speaker.jpg',  badge: '' },
  { id: 7,  name: 'Minimalist Desk Lamp',       brand: 'HomeLight',   price: 18500,  oldPrice: 24000,  rating: 4.4, reviews: 33,  category: 'home-living', image: '/images/products/lamp.jpg',     badge: '' },
  { id: 8,  name: 'Leather Wallet',             brand: 'Craft & Co',  price: 15000,  oldPrice: 20000,  rating: 4.6, reviews: 41,  category: 'fashion',     image: '/images/products/wallet.jpg',   badge: '' },
  { id: 9,  name: 'Yoga Mat Pro',               brand: 'ZenFlow',     price: 22000,  oldPrice: 30000,  rating: 4.7, reviews: 58,  category: 'sports',      image: '/images/products/yoga.jpg',     badge: '' },
  { id: 10, name: 'Ceramic Coffee Mug Set',     brand: 'Terracotta',  price: 12000,  oldPrice: 16000,  rating: 4.5, reviews: 27,  category: 'home-living', image: '/images/products/mugs.jpg',     badge: '' },
  { id: 11, name: 'Skincare Gift Set',          brand: 'GlowLab',     price: 32000,  oldPrice: 42000,  rating: 4.8, reviews: 92,  category: 'beauty',      image: '/images/products/skincare.jpg', badge: 'New' },
  { id: 12, name: 'Board Game: Strategy',       brand: 'TableTop',    price: 25000,  oldPrice: 32000,  rating: 4.7, reviews: 63,  category: 'toys',        image: '/images/products/boardgame.jpg', badge: '' },
  { id: 13, name: 'Wireless Charging Pad',      brand: 'FitTech',     price: 14000,  oldPrice: 19000,  rating: 4.3, reviews: 22,  category: 'electronics', image: '/images/products/charger.jpg',  badge: '' },
  { id: 14, name: 'Winter Jacket',              brand: 'NordWear',    price: 58000,  oldPrice: 75000,  rating: 4.6, reviews: 47,  category: 'fashion',     image: '/images/products/jacket.jpg',   badge: '' }
])

// ===== Category filter =====
const selectedCategory = ref('all')

const categories = computed(() => {
  const map = new Map()
  const labels = {
    electronics: 'Electronics', fashion: 'Fashion', 'home-living': 'Home & Living',
    beauty: 'Beauty', sports: 'Sports', toys: 'Toys & Games'
  }
  allProducts.value.forEach(p => {
    if (!map.has(p.category)) {
      map.set(p.category, { slug: p.category, name: labels[p.category] || p.category, count: 0 })
    }
    map.get(p.category).count++
  })
  return [...map.values()].sort((a, b) => b.count - a.count)
})

// ===== Search results =====
const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return []

  let list = allProducts.value.filter(p => {
    return (
      p.name.toLowerCase().includes(q) ||
      (p.brand && p.brand.toLowerCase().includes(q)) ||
      p.category.toLowerCase().includes(q)
    )
  })

  if (selectedCategory.value !== 'all') {
    list = list.filter(p => p.category === selectedCategory.value)
  }

  // Sort: name match first, then rating
  return list.sort((a, b) => {
    const aName = a.name.toLowerCase().includes(q) ? 1 : 0
    const bName = b.name.toLowerCase().includes(q) ? 1 : 0
    if (aName !== bName) return bName - aName
    return b.rating - a.rating
  })
})

// ===== Highlight matched text =====
const highlight = (text) => {
  const q = query.value.trim()
  if (!q) return text
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return text.replace(new RegExp(`(${escaped})`, 'gi'), '<mark class="rounded bg-[#FEF08A] px-0.5 text-inherit dark:bg-[#FACC15]/30">$1</mark>')
}

// ===== Suggestions =====
const suggestions = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return []
  return allProducts.value
    .filter(p => p.name.toLowerCase().includes(q) || (p.brand && p.brand.toLowerCase().includes(q)))
    .slice(0, 5)
})

const popularSearches = ['earbuds', 'smartwatch', 'shoes', 'backpack', 'skincare', 'camera']

const recentSearches = ref([])

// Load recent searches from localStorage
onMounted(() => {
  try {
    const raw = localStorage.getItem('emox-recent-searches')
    if (raw) recentSearches.value = JSON.parse(raw)
  } catch (e) { /* ignore */ }
})

// Save search to recent
watch(results, (r) => {
  const q = query.value.trim()
  if (!q || r.length === 0) return

  const updated = [q, ...recentSearches.value.filter(s => s !== q)].slice(0, 5)
  recentSearches.value = updated
  try {
    localStorage.setItem('emox-recent-searches', JSON.stringify(updated))
  } catch (e) { /* ignore */ }
})

const applySearch = (term) => {
  query.value = term
  selectedCategory.value = 'all'
}

const clearQuery = () => {
  query.value = ''
  selectedCategory.value = 'all'
}

const clearRecent = () => {
  recentSearches.value = []
  try { localStorage.removeItem('emox-recent-searches') } catch (e) { /* ignore */ }
}

// ===== Add to cart handler =====
const cart = useCartStore()
const onAddToCart = (product) => {
  cart.add({
    id:    product.id,
    name:  product.name,
    price: product.price,
    image: product.image
  })
}
const onToggleWishlist = (product) => console.log('wishlist', product.id)
const isWishlisted = () => false

// ===== Page state =====
const isEmpty = computed(() => query.value.trim() && results.value.length === 0)
const hasQuery = computed(() => query.value.trim().length > 0)
</script>

<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-8 sm:px-6 lg:px-10 lg:py-10 dark:bg-[#080B14]">
    <div class="mx-auto max-w-[1600px]">

      <!-- ===== Breadcrumb ===== -->
      <nav class="mb-6 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
        <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
        <ChevronRight class="h-3.5 w-3.5" />
        <span class="text-[#0F172A] dark:text-[#EDF1F7]">Search</span>
      </nav>

      <!-- ===== Search bar ===== -->
      <div class="mb-6">
        <form
          @submit.prevent
          class="group relative flex h-14 items-center rounded-2xl border border-[#E5E7EB] bg-white px-5
                 transition focus-within:border-[#2563EB] focus-within:ring-4 focus-within:ring-[#2563EB]/10
                 dark:border-[#2E3548] dark:bg-[#121621]
                 dark:focus-within:border-[#3B82F6] dark:focus-within:ring-[#3B82F6]/15"
        >
          <Search class="h-5 w-5 shrink-0 text-[#94A3B8] transition group-focus-within:text-[#2563EB] dark:text-[#64748B] dark:group-focus-within:text-[#3B82F6]" />
          <input
            v-model="query"
            type="search"
            placeholder="Search for products, brands and more…"
            class="h-full w-full bg-transparent px-3 text-[15px] font-medium text-[#0F172A] outline-none placeholder:font-normal placeholder:text-[#94A3B8] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]"
            autofocus
          />
          <button
            v-if="hasQuery"
            type="button"
            aria-label="Clear search"
            @click="clearQuery"
            class="rounded-full p-1.5 text-[#94A3B8] transition hover:bg-[#F3F4F6] hover:text-[#0F172A] dark:text-[#64748B] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
          >
            <X class="h-4 w-4" />
          </button>
        </form>
      </div>

      <!-- ==================================================== -->
      <!-- STATE 1: No query yet — show suggestions              -->
      <!-- ==================================================== -->
      <div v-if="!hasQuery" class="space-y-8">

        <!-- Popular searches -->
        <div>
          <h2 class="mb-3 flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#64748B] dark:text-[#94A3B8]">
            <TrendingUp class="h-4 w-4" />
            Popular searches
          </h2>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="term in popularSearches"
              :key="term"
              type="button"
              @click="applySearch(term)"
              class="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-[13px] font-medium text-[#0F172A] transition hover:border-[#2563EB] hover:bg-[#2563EB]/5 hover:text-[#2563EB] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
            >
              <Search class="h-3.5 w-3.5" />
              {{ term }}
            </button>
          </div>
        </div>

        <!-- Recent searches -->
        <div v-if="recentSearches.length > 0">
          <div class="mb-3 flex items-center justify-between">
            <h2 class="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#64748B] dark:text-[#94A3B8]">
              <Clock class="h-4 w-4" />
              Recent
            </h2>
            <button
              type="button"
              @click="clearRecent"
              class="text-[12px] font-medium text-[#94A3B8] underline-offset-2 transition hover:text-[#EF4444] hover:underline dark:text-[#64748B] dark:hover:text-[#F87171]"
            >
              Clear
            </button>
          </div>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="term in recentSearches"
              :key="term"
              type="button"
              @click="applySearch(term)"
              class="inline-flex items-center gap-1.5 rounded-full bg-[#F3F4F6] px-4 py-2 text-[13px] font-medium text-[#475569] transition hover:bg-[#E5E7EB] hover:text-[#0F172A] dark:bg-[#1B202E] dark:text-[#94A3B8] dark:hover:bg-[#2E3548] dark:hover:text-[#EDF1F7]"
            >
              <Clock class="h-3.5 w-3.5" />
              {{ term }}
            </button>
          </div>
        </div>

        <!-- Categories quick browse -->
        <div>
          <h2 class="mb-3 flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#64748B] dark:text-[#94A3B8]">
            <Sparkles class="h-4 w-4" />
            Browse categories
          </h2>
          <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <NuxtLink
              v-for="cat in categories"
              :key="cat.slug"
              :to="`/category/${cat.slug}`"
              class="group flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#E5E7EB] bg-white p-4 text-center transition hover:-translate-y-0.5 hover:border-[#2563EB]/30 hover:shadow-md dark:border-[#2E3548] dark:bg-[#121621] dark:hover:border-[#3B82F6]/40"
            >
              <p class="text-[13px] font-semibold text-[#0F172A] transition group-hover:text-[#2563EB] dark:text-[#EDF1F7] dark:group-hover:text-[#60A5FA]">
                {{ cat.name }}
              </p>
              <p class="text-[11px] text-[#94A3B8] dark:text-[#64748B]">
                {{ cat.count }} {{ cat.count === 1 ? 'item' : 'items' }}
              </p>
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- ==================================================== -->
      <!-- STATE 2: Query has results                            -->
      <!-- ==================================================== -->
      <div v-else-if="results.length > 0">

        <!-- Header row -->
        <div class="mb-5 flex flex-col gap-3 border-b border-[#E5E7EB] pb-5 dark:border-[#2E3548] sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 class="text-[24px] font-bold tracking-[-0.02em] text-[#0F172A] sm:text-[26px] dark:text-[#EDF1F7]">
              Results for <span class="text-[#2563EB] dark:text-[#60A5FA]">"{{ query }}"</span>
            </h1>
            <p class="mt-1.5 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
              <span class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">{{ results.length }}</span>
              {{ results.length === 1 ? 'product' : 'products' }} found
            </p>
          </div>

          <!-- Category filter chips -->
          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              @click="selectedCategory = 'all'"
              class="rounded-full px-3.5 py-1.5 text-[12px] font-medium transition"
              :class="selectedCategory === 'all'
                ? 'bg-[#2563EB] text-white dark:bg-[#3B82F6]'
                : 'bg-[#F3F4F6] text-[#475569] hover:bg-[#E5E7EB] dark:bg-[#1B202E] dark:text-[#94A3B8] dark:hover:bg-[#2E3548]'"
            >
              All
            </button>
            <button
              v-for="cat in categories"
              :key="cat.slug"
              type="button"
              @click="selectedCategory = cat.slug"
              class="rounded-full px-3.5 py-1.5 text-[12px] font-medium transition"
              :class="selectedCategory === cat.slug
                ? 'bg-[#2563EB] text-white dark:bg-[#3B82F6]'
                : 'bg-[#F3F4F6] text-[#475569] hover:bg-[#E5E7EB] dark:bg-[#1B202E] dark:text-[#94A3B8] dark:hover:bg-[#2E3548]'"
            >
              {{ cat.name }}
            </button>
          </div>
        </div>

        <!-- Results grid -->
        <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-5">
          <ProductCard
            v-for="product in results"
            :key="product.id"
            :product="product"
            :is-wishlisted="isWishlisted(product)"
            @add-to-cart="onAddToCart"
            @toggle-wishlist="onToggleWishlist"
          />
        </div>
      </div>

      <!-- ==================================================== -->
      <!-- STATE 3: Query has no results                         -->
      <!-- ==================================================== -->
      <div v-else-if="isEmpty" class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-20 text-center dark:border-[#2E3548] dark:bg-[#121621]">

        <div class="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB] dark:from-[#1E3A8A]/30 dark:to-[#1E3A8A]/10 dark:text-[#60A5FA]">
          <Package class="h-9 w-9" />
        </div>

        <h2 class="text-[18px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
          No results for "{{ query }}"
        </h2>
        <p class="mt-1.5 max-w-sm text-[14px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          We couldn't find any products matching your search. Try different keywords or check the spelling.
        </p>

        <!-- Suggestions -->
        <div class="mt-6">
          <p class="mb-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B]">
            Try searching for
          </p>
          <div class="flex flex-wrap justify-center gap-2">
            <button
              v-for="term in popularSearches.slice(0, 4)"
              :key="term"
              type="button"
              @click="applySearch(term)"
              class="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#0F172A] transition hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
            >
              <Search class="h-3 w-3" />
              {{ term }}
            </button>
          </div>
        </div>

        <NuxtLink
          to="/shop"
          class="mt-8 inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
        >
          Browse all products
          <ArrowRight class="h-4 w-4" />
        </NuxtLink>
      </div>

    </div>
  </div>
</template>