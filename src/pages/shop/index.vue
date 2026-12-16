

<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-8 sm:px-6 lg:px-10 lg:py-10 dark:bg-[#080B14]">
    <div class="mx-auto max-w-[1600px]">

      <!-- ============ PAGE HEADER ============ -->
      <header class="mb-8 flex flex-col gap-6 border-b border-[#E5E7EB] pb-6 dark:border-[#2E3548] md:flex-row md:items-end md:justify-between">

        <div class="min-w-0">
          <nav class="mb-3 flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] dark:text-[#64748B]">
            <NuxtLink to="/" class="transition hover:text-[#2563EB] dark:hover:text-[#60A5FA]">Home</NuxtLink>
            <ChevronRight class="h-3 w-3" />
            <span class="text-[#475569] dark:text-[#94A3B8]">Shop</span>
          </nav>

          <h1 class="text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[40px] dark:text-[#EDF1F7]">
            All Products
          </h1>
          <p class="mt-3 text-[15px] leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            <span class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">{{ filtered.length }}</span>
            {{ filtered.length === 1 ? 'product' : 'products' }} found
            <template v-if="activeCount > 0">
              <span class="mx-2">·</span>
              <span class="font-medium text-[#2563EB] dark:text-[#60A5FA]">{{ activeCount }} filter{{ activeCount === 1 ? '' : 's' }} applied</span>
            </template>
          </p>
        </div>

        <!-- Right-side controls -->
        <div class="flex flex-wrap items-center gap-2.5">

          <button
            type="button"
            @click="filtersOpen = true"
            class="group inline-flex h-11 items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4
                   text-sm font-semibold text-[#0F172A] shadow-sm transition
                   hover:border-[#2563EB]/50 hover:shadow-md active:scale-[0.98]
                   dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7]
                   dark:hover:border-[#3B82F6]/50"
          >
            <SlidersHorizontal class="h-4 w-4 transition group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA]" />
            Filters
            <span
              v-if="activeCount > 0"
              class="ml-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full
                     bg-[#2563EB] px-1.5 text-[10px] font-bold text-white dark:bg-[#3B82F6]"
            >
              {{ activeCount }}
            </span>
          </button>

          <SortDropdown />

          <!-- View toggle -->
          <div class="hidden items-center gap-1 rounded-xl border border-[#E5E7EB] bg-white p-1 shadow-sm
                      dark:border-[#2E3548] dark:bg-[#121621] lg:flex">
            <button
              type="button"
              aria-label="Grid view"
              :aria-pressed="view === 'grid'"
              @click="view = 'grid'"
              class="flex h-9 w-9 items-center justify-center rounded-lg transition"
              :class="view === 'grid'
                ? 'bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]'
                : 'text-[#94A3B8] hover:text-[#475569] dark:text-[#64748B] dark:hover:text-[#94A3B8]'"
            >
              <LayoutGrid class="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="List view"
              :aria-pressed="view === 'list'"
              @click="view = 'list'"
              class="flex h-9 w-9 items-center justify-center rounded-lg transition"
              :class="view === 'list'
                ? 'bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]'
                : 'text-[#94A3B8] hover:text-[#475569] dark:text-[#64748B] dark:hover:text-[#94A3B8]'"
            >
              <List class="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <!-- ============ ACTIVE FILTER CHIPS ============ -->
      <Transition
        enter-active-class="transition duration-200"
        enter-from-class="opacity-0 -translate-y-1"
        leave-active-class="transition duration-150"
        leave-to-class="opacity-0"
      >
        <div v-if="activeCount > 0" class="mb-6 flex flex-wrap items-center gap-2">

          <span class="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
            Active
          </span>

          <button
            v-for="cat in filters.categories"
            :key="cat"
            type="button"
            @click="filters.categories = filters.categories.filter(c => c !== cat)"
            class="group inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/30
                   bg-[#2563EB]/5 px-3 py-1 text-xs font-semibold text-[#2563EB] transition
                   hover:border-[#2563EB]/60 hover:bg-[#2563EB]/10
                   dark:border-[#3B82F6]/40 dark:bg-[#3B82F6]/10 dark:text-[#60A5FA]"
          >
            {{ categoriesWithCounts.find(c => c.slug === cat)?.name || cat }}
            <X class="h-3 w-3 opacity-70 group-hover:opacity-100" />
          </button>

          <button
            v-if="filters.priceMin != null || filters.priceMax != null"
            type="button"
            @click="filters.priceMin = null; filters.priceMax = null"
            class="group inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/30
                   bg-[#2563EB]/5 px-3 py-1 text-xs font-semibold text-[#2563EB] transition
                   hover:border-[#2563EB]/60 hover:bg-[#2563EB]/10
                   dark:border-[#3B82F6]/40 dark:bg-[#3B82F6]/10 dark:text-[#60A5FA]"
          >
            {{ filters.priceMin ?? '0' }} – {{ filters.priceMax ?? '∞' }}
            <X class="h-3 w-3 opacity-70 group-hover:opacity-100" />
          </button>

          <button
            v-if="filters.minRating != null"
            type="button"
            @click="filters.minRating = null"
            class="group inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/30
                   bg-[#2563EB]/5 px-3 py-1 text-xs font-semibold text-[#2563EB] transition
                   hover:border-[#2563EB]/60 hover:bg-[#2563EB]/10
                   dark:border-[#3B82F6]/40 dark:bg-[#3B82F6]/10 dark:text-[#60A5FA]"
          >
            {{ filters.minRating }}★ & up
            <X class="h-3 w-3 opacity-70 group-hover:opacity-100" />
          </button>

          <button
            v-if="filters.inStockOnly"
            type="button"
            @click="filters.inStockOnly = false"
            class="group inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/30
                   bg-[#2563EB]/5 px-3 py-1 text-xs font-semibold text-[#2563EB] transition
                   hover:border-[#2563EB]/60 hover:bg-[#2563EB]/10
                   dark:border-[#3B82F6]/40 dark:bg-[#3B82F6]/10 dark:text-[#60A5FA]"
          >
            In stock only
            <X class="h-3 w-3 opacity-70 group-hover:opacity-100" />
          </button>

          <button
            type="button"
            @click="reset"
            class="ml-1 text-xs font-semibold text-[#475569] underline-offset-4 transition
                   hover:text-[#2563EB] hover:underline
                   dark:text-[#94A3B8] dark:hover:text-[#60A5FA]"
          >
            Clear all
          </button>
        </div>
      </Transition>

      <!-- ============ PRODUCTS ============ -->
      <div
        v-if="filtered.length === 0"
        class="flex flex-col items-center justify-center rounded-2xl border border-dashed
               border-[#E5E7EB] bg-white py-24 text-center dark:border-[#2E3548] dark:bg-[#121621]"
      >
        <div class="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl
                    bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB]
                    dark:from-[#1E3A8A]/30 dark:to-[#1E3A8A]/10 dark:text-[#60A5FA]">
          <Package class="h-9 w-9" />
        </div>
        <h3 class="text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#EDF1F7]">
          No products match your filters
        </h3>
        <p class="mt-1.5 max-w-sm text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          Try removing a filter or two to see more results.
        </p>
        <button
          type="button"
          @click="reset"
          class="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5
                 text-sm font-semibold text-white shadow-sm transition
                 hover:bg-[#1D4ED8] active:scale-[0.98]
                 dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
        >
          Clear all filters
        </button>
      </div>

      <!-- Smooth switch between grid and list -->
      <Transition name="view-switch" mode="out-in">

        <!-- GRID VIEW -->
        <div
          v-if="view === 'grid'"
          key="grid"
          class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-5"
        >
          <ProductCard
            v-for="product in paged"
            :key="product.id"
            :product="product"
            :is-wishlisted="isWishlisted(product)"
            @add-to-cart="onAddToCart"
            @toggle-wishlist="onToggleWishlist"
          />
        </div>

        <!-- LIST VIEW -->
        <div
          v-else
          key="list"
          class="space-y-3"
        >
          <ProductCard
            v-for="product in paged"
            :key="product.id"
            :product="product"
            :is-wishlisted="isWishlisted(product)"
            layout="list"
            @add-to-cart="onAddToCart"
            @toggle-wishlist="onToggleWishlist"
          />
        </div>
      </Transition>

      <!-- ============ PAGINATION ============ -->
      <nav
        v-if="totalPages > 1"
        class="mt-10 flex flex-col items-center gap-3"
        aria-label="Pagination"
      >
        <div class="flex items-center gap-1.5">
          <button
            type="button"
            :disabled="page === 1"
            @click="page--"
            aria-label="Previous page"
            class="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB]
                   bg-white text-[#475569] transition hover:border-[#2563EB] hover:text-[#2563EB]
                   disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#E5E7EB]
                   disabled:hover:text-[#475569]
                   dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#94A3B8]
                   dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
          >
            <ChevronLeft class="h-4 w-4" />
          </button>

          <button
            v-for="n in totalPages"
            :key="n"
            type="button"
            @click="page = n"
            class="flex h-10 min-w-[40px] items-center justify-center rounded-xl px-3 text-sm font-semibold transition"
            :class="n === page
              ? 'bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/25 dark:bg-[#3B82F6] dark:shadow-[#3B82F6]/25'
              : 'border border-[#E5E7EB] bg-white text-[#475569] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#94A3B8] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]'"
          >
            {{ n }}
          </button>

          <button
            type="button"
            :disabled="page === totalPages"
            @click="page++"
            aria-label="Next page"
            class="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB]
                   bg-white text-[#475569] transition hover:border-[#2563EB] hover:text-[#2563EB]
                   disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#E5E7EB]
                   disabled:hover:text-[#475569]
                   dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#94A3B8]
                   dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
          >
            <ChevronRight class="h-4 w-4" />
          </button>
        </div>
        <p class="text-xs text-[#94A3B8] dark:text-[#64748B]">
          Page {{ page }} of {{ totalPages }}
        </p>
      </nav>
    </div>

    <!-- ============ FILTER DRAWER ============ -->
    <Transition name="drawer">
      <div
        v-if="filtersOpen"
        class="fixed inset-0 z-[100]"
        role="dialog"
        aria-modal="true"
        aria-label="Filters"
      >
        <Transition name="backdrop" appear>
          <div
            v-if="filtersOpen"
            class="absolute inset-0 bg-black/50 backdrop-blur-sm dark:bg-black/70"
            @click="filtersOpen = false"
          />
        </Transition>

        <Transition :name="isDesktop ? 'panel-left' : 'panel-right'" appear>
          <div
            v-if="filtersOpen"
            class="absolute top-0 flex h-full flex-col bg-white shadow-2xl will-change-transform
                   dark:bg-[#121621]"
            :class="isDesktop ? 'left-0 w-[380px]' : 'right-0 w-[88%] max-w-[380px]'"
          >
            <div class="flex h-[68px] items-center justify-between border-b border-[#E5E7EB] px-6 dark:border-[#2E3548]">
              <div>
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                  Refine results
                </p>
                <p class="mt-0.5 text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#EDF1F7]">
                  Filters
                  <span
                    v-if="activeCount > 0"
                    class="ml-1.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full
                           bg-[#2563EB] px-1.5 text-[10px] font-bold text-white align-middle dark:bg-[#3B82F6]"
                  >
                    {{ activeCount }}
                  </span>
                </p>
              </div>
              <button
                @click="filtersOpen = false"
                aria-label="Close filters"
                class="rounded-lg p-2 text-[#475569] transition hover:bg-[#F3F4F6] hover:text-[#0F172A]
                       active:scale-95 dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
              >
                <X class="h-5 w-5" />
              </button>
            </div>

            <div class="flex-1 overflow-y-auto px-6 py-6">
              <FilterPanel :categories="categoriesWithCounts" />
            </div>

            <div class="border-t border-[#E5E7EB] p-5 dark:border-[#2E3548]">
              <div class="flex gap-2.5">
                <button
                  v-if="activeCount > 0"
                  type="button"
                  @click="reset"
                  class="inline-flex h-12 flex-1 items-center justify-center rounded-xl border
                         border-[#E5E7EB] bg-white px-4 text-sm font-semibold text-[#475569] transition
                         hover:border-[#2563EB] hover:text-[#2563EB]
                         dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#94A3B8]
                         dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
                >
                  Clear all
                </button>
                <button
                  type="button"
                  @click="filtersOpen = false"
                  class="inline-flex h-12 flex-[2] items-center justify-center gap-2 rounded-xl
                         bg-[#2563EB] text-sm font-semibold text-white shadow-sm transition
                         hover:bg-[#1D4ED8] active:scale-[0.98]
                         dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
                >
                  Show {{ filtered.length }} {{ filtered.length === 1 ? 'result' : 'results' }}
                </button>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import {
  SlidersHorizontal, X, Package, ChevronLeft, ChevronRight,
  LayoutGrid, List
} from 'lucide-vue-next'

const { filters, reset, activeCount } = useProductFilters()

// ---- View state ----
const view = ref('grid') // 'grid' | 'list'

onMounted(() => {
  const saved = localStorage.getItem('shop-view')
  if (saved === 'grid' || saved === 'list') view.value = saved
})

watch(view, (v) => {
  if (typeof localStorage !== 'undefined') localStorage.setItem('shop-view', v)
})

// ---- Filter state ----
const filtersOpen = ref(false)
const page = ref(1)
const perPage = 12

// ---- Viewport (for drawer direction) ----
const isDesktop = ref(false)
const updateViewport = () => {
  if (typeof window !== 'undefined') isDesktop.value = window.innerWidth >= 1024
}
onMounted(() => {
  updateViewport()
  window.addEventListener('resize', updateViewport)
})
onBeforeUnmount(() => window.removeEventListener('resize', updateViewport))

// ---- Mock data (replace with useFetch) ----
const allProducts = ref([
  { id: 1,  name: 'Wireless Bluetooth Earbuds', price: 42500,  oldPrice: 55000,  rating: 4.8, reviews: 120, category: 'electronics', image: '/images/products/earbuds.jpg',  badge: 'Best Seller', stock: 14, description: 'Premium wireless earbuds with active noise cancellation and 30-hour battery life.' },
  { id: 2,  name: 'Smart Watch Series 8',       price: 65000,  oldPrice: 80000,  rating: 4.7, reviews: 89,  category: 'electronics', image: '/images/products/watch.jpg',    badge: 'Popular',     stock: 8,  description: 'Advanced fitness tracking, heart-rate monitoring, and always-on display in a sleek design.' },
  { id: 3,  name: 'Laptop Backpack',            price: 35000,  oldPrice: 45000,  rating: 4.6, reviews: 64,  category: 'fashion',     image: '/images/products/backpack.jpg',  badge: '',            stock: 22, description: 'Water-resistant laptop backpack with padded compartments and USB charging port.' },
  { id: 4,  name: 'Premium Running Shoes',      price: 48000,  oldPrice: 60000,  rating: 4.9, reviews: 156, category: 'sports',      image: '/images/products/shoes.jpg',     badge: 'Hot',         stock: 6,  description: 'Lightweight running shoes with responsive cushioning and breathable mesh upper.' },
  { id: 5,  name: 'Digital Camera',             price: 185000, oldPrice: 220000, rating: 4.8, reviews: 45,  category: 'electronics', image: '/images/products/camera.jpg',    badge: '',            stock: 3,  description: 'Professional mirrorless camera with 4K video and 24MP sensor for stunning images.' },
  { id: 6,  name: 'Bluetooth Speaker',          price: 28000,  oldPrice: 35000,  rating: 4.5, reviews: 72,  category: 'electronics', image: '/images/products/speaker.jpg',   badge: '',            stock: 0,  description: 'Portable Bluetooth speaker with 360° sound, waterproof design, and 12-hour playtime.' },
  { id: 7,  name: 'Minimalist Desk Lamp',       price: 18500,  oldPrice: 24000,  rating: 4.4, reviews: 33,  category: 'home-living', image: '/images/products/lamp.jpg',      badge: '',            stock: 12, description: 'Modern LED desk lamp with adjustable brightness and wireless charging base.' },
  { id: 8,  name: 'Leather Wallet',             price: 15000,  oldPrice: 20000,  rating: 4.6, reviews: 41,  category: 'fashion',     image: '/images/products/wallet.jpg',    badge: '',            stock: 15, description: 'Genuine leather bifold wallet with RFID protection and multiple card slots.' },
  { id: 9,  name: 'Yoga Mat Pro',               price: 22000,  oldPrice: 30000,  rating: 4.7, reviews: 58,  category: 'sports',      image: '/images/products/yoga.jpg',      badge: '',            stock: 18, description: 'Extra-thick non-slip yoga mat with alignment lines for perfect posture.' },
  { id: 10, name: 'Ceramic Coffee Mug Set',     price: 12000,  oldPrice: 16000,  rating: 4.5, reviews: 27,  category: 'home-living', image: '/images/products/mugs.jpg',      badge: '',            stock: 30, description: 'Set of 4 handcrafted ceramic mugs with unique glazed finishes.' },
  { id: 11, name: 'Skincare Gift Set',          price: 32000,  oldPrice: 42000,  rating: 4.8, reviews: 92,  category: 'beauty',      image: '/images/products/skincare.jpg',  badge: 'New',         stock: 9,  description: 'Complete skincare routine set with cleanser, serum, moisturizer, and SPF.' },
  { id: 12, name: 'Board Game: Strategy',       price: 25000,  oldPrice: 32000,  rating: 4.7, reviews: 63,  category: 'toys',        image: '/images/products/boardgame.jpg', badge: '',            stock: 11, description: 'Award-winning strategy board game for 2-6 players. Hours of fun guaranteed.' }
])

const categoriesWithCounts = computed(() => {
  const map = new Map()
  const labels = {
    electronics: 'Electronics', fashion: 'Fashion', 'home-living': 'Home & Living',
    beauty: 'Beauty', sports: 'Sports', toys: 'Toys & Games'
  }
  allProducts.value.forEach(p => {
    const c = map.get(p.category) || { name: labels[p.category] || p.category, slug: p.category, count: 0 }
    c.count++
    map.set(p.category, c)
  })
  return [...map.values()].sort((a, b) => b.count - a.count)
})

const filtered = computed(() => {
  let list = allProducts.value
  if (filters.categories.length) list = list.filter(p => filters.categories.includes(p.category))
  if (filters.priceMin != null && filters.priceMin !== '') list = list.filter(p => p.price >= Number(filters.priceMin))
  if (filters.priceMax != null && filters.priceMax !== '') list = list.filter(p => p.price <= Number(filters.priceMax))
  if (filters.minRating != null) list = list.filter(p => p.rating >= filters.minRating)
  if (filters.inStockOnly) list = list.filter(p => p.stock > 0)

  const s = filters.sortBy
  if (s === 'price-asc')  list = [...list].sort((a, b) => a.price - b.price)
  if (s === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
  if (s === 'rating')     list = [...list].sort((a, b) => b.rating - a.rating)
  if (s === 'newest')     list = [...list].sort((a, b) => b.id - a.id)
  return list
})

const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / perPage)))
const paged = computed(() => {
  const start = (page.value - 1) * perPage
  return filtered.value.slice(start, start + perPage)
})

watch(
  [() => filters.categories, () => filters.priceMin, () => filters.priceMax,
   () => filters.minRating, () => filters.inStockOnly, () => filters.sortBy],
  () => { page.value = 1 }
)

// ---- Body scroll lock + Esc close ----
watch(filtersOpen, (open) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = open ? 'hidden' : ''
})

const onKey = (e) => { if (e.key === 'Escape') filtersOpen.value = false }
onMounted(() => document.addEventListener('keydown', onKey))
onBeforeUnmount(() => document.removeEventListener('keydown', onKey))

// ---- Actions (wire to your stores) ----
const onAddToCart = (p) => console.log('add to cart', p.id)
const onToggleWishlist = (p) => console.log('toggle wishlist', p.id)
const isWishlisted = () => false
</script>

<style scoped>
/* ===== Drawer ===== */
.drawer-enter-active,
.drawer-leave-active { transition: none; }

.backdrop-enter-active { transition: opacity 0.2s ease-out; }
.backdrop-leave-active { transition: opacity 0.18s ease-in; }
.backdrop-enter-from,
.backdrop-leave-to { opacity: 0; }

.panel-right-enter-active { transition: transform 0.38s cubic-bezier(0.32, 0.72, 0, 1); }
.panel-right-leave-active { transition: transform 0.28s cubic-bezier(0.4, 0, 1, 1); }
.panel-right-enter-from,
.panel-right-leave-to { transform: translate3d(100%, 0, 0); }

.panel-left-enter-active { transition: transform 0.38s cubic-bezier(0.32, 0.72, 0, 1); }
.panel-left-leave-active { transition: transform 0.28s cubic-bezier(0.4, 0, 1, 1); }
.panel-left-enter-from,
.panel-left-leave-to { transform: translate3d(-100%, 0, 0); }

/* ===== View switch ===== */
.view-switch-enter-active { transition: opacity 0.22s ease, transform 0.22s ease; }
.view-switch-leave-active { transition: opacity 0.15s ease, transform 0.15s ease; }
.view-switch-enter-from { opacity: 0; transform: translateY(6px); }
.view-switch-leave-to { opacity: 0; transform: translateY(-4px); }

/* ===== Reduced motion ===== */
@media (prefers-reduced-motion: reduce) {
  .panel-left-enter-active,
  .panel-left-leave-active,
  .panel-right-enter-active,
  .panel-right-leave-active,
  .backdrop-enter-active,
  .backdrop-leave-active,
  .view-switch-enter-active,
  .view-switch-leave-active {
    transition-duration: 0.01ms !important;
  }
}
</style>