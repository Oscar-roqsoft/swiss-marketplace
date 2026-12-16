<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import {
  SlidersHorizontal, X, Package, ChevronLeft, ChevronRight,
  LayoutGrid, List, ChevronRight as ChevronRightSm, ArrowLeft
} from 'lucide-vue-next'
import { getCategoryBySlug } from '@/composables/utils/categories'

const route = useRoute()

// ===== Category from slug =====
const category = computed(() => getCategoryBySlug(route.params.slug))

if (!category.value) {
  throw createError({ statusCode: 404, statusMessage: 'Category not found' })
}

// ===== Products (mock — replace with useFetch) =====
const allProducts = ref([
  { id: 1,  name: 'Wireless Bluetooth Earbuds', price: 42500,  oldPrice: 55000,  rating: 4.8, reviews: 120, category: 'electronics', image: '/images/products/earbuds.jpg',  badge: 'Best Seller', stock: 14 },
  { id: 2,  name: 'Smart Watch Series 8',       price: 65000,  oldPrice: 80000,  rating: 4.7, reviews: 89,  category: 'electronics', image: '/images/products/watch.jpg',    badge: 'Popular',     stock: 8 },
  { id: 3,  name: 'Laptop Backpack',            price: 35000,  oldPrice: 45000,  rating: 4.6, reviews: 64,  category: 'fashion',     image: '/images/products/backpack.jpg', badge: '',            stock: 22 },
  { id: 4,  name: 'Premium Running Shoes',      price: 48000,  oldPrice: 60000,  rating: 4.9, reviews: 156, category: 'sports',      image: '/images/products/shoes.jpg',    badge: 'Hot',         stock: 6 },
  { id: 5,  name: 'Digital Camera',             price: 185000, oldPrice: 220000, rating: 4.8, reviews: 45,  category: 'electronics', image: '/images/products/camera.jpg',   badge: '',            stock: 3 },
  { id: 6,  name: 'Bluetooth Speaker',          price: 28000,  oldPrice: 35000,  rating: 4.5, reviews: 72,  category: 'electronics', image: '/images/products/speaker.jpg',  badge: '',            stock: 0 },
  { id: 7,  name: 'Minimalist Desk Lamp',       price: 18500,  oldPrice: 24000,  rating: 4.4, reviews: 33,  category: 'home-living', image: '/images/products/lamp.jpg',     badge: '',            stock: 12 },
  { id: 8,  name: 'Leather Wallet',             price: 15000,  oldPrice: 20000,  rating: 4.6, reviews: 41,  category: 'fashion',     image: '/images/products/wallet.jpg',   badge: '',            stock: 15 },
  { id: 9,  name: 'Yoga Mat Pro',               price: 22000,  oldPrice: 30000,  rating: 4.7, reviews: 58,  category: 'sports',      image: '/images/products/yoga.jpg',     badge: '',            stock: 18 },
  { id: 10, name: 'Ceramic Coffee Mug Set',     price: 12000,  oldPrice: 16000,  rating: 4.5, reviews: 27,  category: 'home-living', image: '/images/products/mugs.jpg',     badge: '',            stock: 30 },
  { id: 11, name: 'Skincare Gift Set',          price: 32000,  oldPrice: 42000,  rating: 4.8, reviews: 92,  category: 'beauty',      image: '/images/products/skincare.jpg', badge: 'New',         stock: 9 },
  { id: 12, name: 'Board Game: Strategy',       price: 25000,  oldPrice: 32000,  rating: 4.7, reviews: 63,  category: 'toys',        image: '/images/products/boardgame.jpg', badge: '',            stock: 11 }
])

// ===== Filter state =====
const filtersOpen = ref(false)
const isDesktop = ref(false)
const sortBy = ref('featured')
const minPrice = ref(null)
const maxPrice = ref(null)
const minRating = ref(null)
const inStockOnly = ref(false)
const view = ref('grid')

const updateViewport = () => {
  if (typeof window !== 'undefined') isDesktop.value = window.innerWidth >= 1024
}
onMounted(() => {
  updateViewport()
  window.addEventListener('resize', updateViewport)
  // Load saved view
  const saved = localStorage.getItem('category-view')
  if (saved === 'grid' || saved === 'list') view.value = saved
})
onBeforeUnmount(() => window.removeEventListener('resize', updateViewport))

watch(view, (v) => {
  if (typeof localStorage !== 'undefined') localStorage.setItem('category-view', v)
})

// ===== Category products =====
const categoryProducts = computed(() =>
  allProducts.value.filter(p => p.category === category.value.slug)
)

// ===== Filtered + sorted =====
const filtered = computed(() => {
  let list = categoryProducts.value

  if (minPrice.value !== null && minPrice.value !== '') {
    list = list.filter(p => p.price >= Number(minPrice.value))
  }
  if (maxPrice.value !== null && maxPrice.value !== '') {
    list = list.filter(p => p.price <= Number(maxPrice.value))
  }
  if (minRating.value !== null) {
    list = list.filter(p => p.rating >= Number(minRating.value))
  }
  if (inStockOnly.value) {
    list = list.filter(p => p.stock > 0)
  }

  const s = sortBy.value
  if (s === 'price-asc')  list = [...list].sort((a, b) => a.price - b.price)
  if (s === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
  if (s === 'rating')     list = [...list].sort((a, b) => b.rating - a.rating)
  if (s === 'newest')     list = [...list].sort((a, b) => b.id - a.id)

  return list
})

const activeFilterCount = computed(() => {
  let n = 0
  if (minPrice.value !== null) n++
  if (maxPrice.value !== null) n++
  if (minRating.value !== null) n++
  if (inStockOnly.value) n++
  return n
})

const resetFilters = () => {
  minPrice.value = null
  maxPrice.value = null
  minRating.value = null
  inStockOnly.value = false
  sortBy.value = 'featured'
}

// ===== Add to cart / wishlist =====
const cart = useCartStore()
const wishlist = useWishlistStore()

const onAddToCart = (p) => {
  cart.add({ id: p.id, name: p.name, price: p.price, image: p.image })
}
const onToggleWishlist = (p) => {
  wishlist.toggle({
    id: p.id, name: p.name, price: p.price, oldPrice: p.oldPrice,
    rating: p.rating, reviews: p.reviews, image: p.image, badge: p.badge
  })
}
const isWishlisted = (p) => wishlist.has(p.id)

// ===== Body scroll lock =====
watch(filtersOpen, (open) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = open ? 'hidden' : ''
})

const onKey = (e) => { if (e.key === 'Escape') filtersOpen.value = false }
onMounted(() => document.addEventListener('keydown', onKey))
onBeforeUnmount(() => document.removeEventListener('keydown', onKey))

const sortOptions = [
  { label: 'Featured',          value: 'featured' },
  { label: 'Price: Low → High', value: 'price-asc' },
  { label: 'Price: High → Low', value: 'price-desc' },
  { label: 'Highest rated',     value: 'rating' },
  { label: 'Newest',            value: 'newest' }
]
</script>

<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-8 sm:px-6 lg:px-10 lg:py-10 dark:bg-[#080B14]">
    <div class="mx-auto max-w-[1600px]">

      <!-- ===== Breadcrumb ===== -->
      <nav class="mb-6 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
        <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
        <ChevronRightSm class="h-3.5 w-3.5" />
        <NuxtLink to="/category" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Categories</NuxtLink>
        <ChevronRightSm class="h-3.5 w-3.5" />
        <span class="text-[#0F172A] dark:text-[#EDF1F7]">{{ category.name }}</span>
      </nav>

      <!-- ===== Category hero ===== -->
      <div class="mb-8 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white dark:border-[#2E3548] dark:bg-[#121621]">
        <div class="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">

          <!-- Decorative -->
          <div class="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#2563EB]/10 blur-3xl dark:bg-[#3B82F6]/20" />

          <div class="relative flex items-center gap-4">
            <div
              class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]"
            >
              <component :is="category.icon" class="h-7 w-7" />
            </div>
            <div>
              <h1 class="text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#0F172A] sm:text-[30px] dark:text-[#EDF1F7]">
                {{ category.name }}
              </h1>
              <p class="mt-1 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
                {{ category.tagline }} · {{ categoryProducts.length }} {{ categoryProducts.length === 1 ? 'product' : 'products' }}
              </p>
            </div>
          </div>

          <NuxtLink
            to="/categories"
            class="relative inline-flex h-10 w-fit items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 text-[13px] font-semibold text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
          >
            <ArrowLeft class="h-3.5 w-3.5" />
            All categories
          </NuxtLink>
        </div>
      </div>

      <!-- ===== Toolbar ===== -->
      <div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

        <!-- Left: result count -->
        <p class="text-[14px] text-[#64748B] dark:text-[#94A3B8]">
          <span class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">{{ filtered.length }}</span>
          {{ filtered.length === 1 ? 'product' : 'products' }}
          <template v-if="activeFilterCount > 0">
            · {{ activeFilterCount }} filter{{ activeFilterCount === 1 ? '' : 's' }} applied
          </template>
        </p>

        <!-- Right: controls -->
        <div class="flex flex-wrap items-center gap-2">

          <!-- Filter button -->
          <button
            type="button"
            @click="filtersOpen = true"
            class="group inline-flex h-10 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-[13px] font-semibold text-[#0F172A] shadow-sm transition hover:border-[#2563EB]/50 hover:shadow-md active:scale-[0.98] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#3B82F6]/50"
          >
            <SlidersHorizontal class="h-4 w-4" />
            Filters
            <span
              v-if="activeFilterCount > 0"
              class="ml-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#2563EB] px-1.5 text-[10px] font-bold text-white dark:bg-[#3B82F6]"
            >
              {{ activeFilterCount }}
            </span>
          </button>

          <!-- Sort -->
          <div class="relative">
            <select
              v-model="sortBy"
              class="h-10 cursor-pointer appearance-none rounded-lg border border-[#E5E7EB] bg-white pl-3.5 pr-9 text-[13px] font-semibold text-[#0F172A] shadow-sm outline-none transition hover:border-[#94A3B8] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
            >
              <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>
            <ChevronRight class="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rotate-90 text-[#94A3B8] dark:text-[#64748B]" />
          </div>

          <!-- View toggle -->
          <div class="hidden items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white p-1 shadow-sm dark:border-[#2E3548] dark:bg-[#121621] lg:flex">
            <button
              type="button"
              aria-label="Grid view"
              :aria-pressed="view === 'grid'"
              @click="view = 'grid'"
              class="flex h-8 w-8 items-center justify-center rounded-md transition"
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
              class="flex h-8 w-8 items-center justify-center rounded-md transition"
              :class="view === 'list'
                ? 'bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]'
                : 'text-[#94A3B8] hover:text-[#475569] dark:text-[#64748B] dark:hover:text-[#94A3B8]'"
            >
              <List class="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <!-- ===== Active filter chips ===== -->
      <div v-if="activeFilterCount > 0" class="mb-6 flex flex-wrap items-center gap-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
          Active
        </span>

        <button
          v-if="minPrice !== null || maxPrice !== null"
          type="button"
          @click="minPrice = null; maxPrice = null"
          class="group inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/5 px-3 py-1 text-xs font-semibold text-[#2563EB] transition hover:border-[#2563EB]/60 hover:bg-[#2563EB]/10 dark:border-[#3B82F6]/40 dark:bg-[#3B82F6]/10 dark:text-[#60A5FA]"
        >
          {{ minPrice ?? '0' }} – {{ maxPrice ?? '∞' }}
          <X class="h-3 w-3 opacity-70 group-hover:opacity-100" />
        </button>

        <button
          v-if="minRating !== null"
          type="button"
          @click="minRating = null"
          class="group inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/5 px-3 py-1 text-xs font-semibold text-[#2563EB] transition hover:border-[#2563EB]/60 hover:bg-[#2563EB]/10 dark:border-[#3B82F6]/40 dark:bg-[#3B82F6]/10 dark:text-[#60A5FA]"
        >
          {{ minRating }}★ & up
          <X class="h-3 w-3 opacity-70 group-hover:opacity-100" />
        </button>

        <button
          v-if="inStockOnly"
          type="button"
          @click="inStockOnly = false"
          class="group inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/5 px-3 py-1 text-xs font-semibold text-[#2563EB] transition hover:border-[#2563EB]/60 hover:bg-[#2563EB]/10 dark:border-[#3B82F6]/40 dark:bg-[#3B82F6]/10 dark:text-[#60A5FA]"
        >
          In stock only
          <X class="h-3 w-3 opacity-70 group-hover:opacity-100" />
        </button>

        <button
          type="button"
          @click="resetFilters"
          class="ml-1 text-xs font-semibold text-[#475569] underline-offset-4 transition hover:text-[#2563EB] hover:underline dark:text-[#94A3B8] dark:hover:text-[#60A5FA]"
        >
          Clear all
        </button>
      </div>

      <!-- ===== Empty ===== -->
      <div
        v-if="filtered.length === 0"
        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-20 text-center dark:border-[#2E3548] dark:bg-[#121621]"
      >
        <div class="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB] dark:from-[#1E3A8A]/30 dark:to-[#1E3A8A]/10 dark:text-[#60A5FA]">
          <Package class="h-9 w-9" />
        </div>
        <h2 class="text-[17px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
          {{ categoryProducts.length === 0 ? 'No products in this category yet' : 'No products match your filters' }}
        </h2>
        <p class="mt-1.5 max-w-sm text-[14px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          {{ categoryProducts.length === 0
            ? 'Check back soon — we\'re adding new products all the time.'
            : 'Try removing a filter or two to see more results.'
          }}
        </p>
        <button
          v-if="categoryProducts.length > 0"
          type="button"
          @click="resetFilters"
          class="mt-6 inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
        >
          Clear all filters
        </button>
        <NuxtLink
          v-else
          to="/categories"
          class="mt-6 inline-flex h-10 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 text-[13px] font-semibold text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
        >
          Browse other categories
        </NuxtLink>
      </div>

      <!-- ===== Grid / List ===== -->
      <Transition name="view-switch" mode="out-in">
        <div
          v-if="view === 'grid'"
          key="grid"
          class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-5"
        >
          <ProductCard
            v-for="p in filtered"
            :key="p.id"
            :product="p"
            :is-wishlisted="isWishlisted(p)"
            @add-to-cart="onAddToCart"
            @toggle-wishlist="onToggleWishlist"
          />
        </div>

        <div
          v-else
          key="list"
          class="space-y-3"
        >
          <ProductCard
            v-for="p in filtered"
            :key="p.id"
            :product="p"
            :is-wishlisted="isWishlisted(p)"
            layout="list"
            @add-to-cart="onAddToCart"
            @toggle-wishlist="onToggleWishlist"
          />
        </div>
      </Transition>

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
            class="absolute top-0 flex h-full flex-col bg-white shadow-2xl will-change-transform dark:bg-[#121621]"
            :class="isDesktop ? 'left-0 w-[380px]' : 'right-0 w-[88%] max-w-[380px]'"
          >
            <!-- Header -->
            <div class="flex h-[68px] items-center justify-between border-b border-[#E5E7EB] px-6 dark:border-[#2E3548]">
              <div>
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                  Refine results
                </p>
                <p class="mt-0.5 text-[17px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
                  Filters
                  <span
                    v-if="activeFilterCount > 0"
                    class="ml-1.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#2563EB] px-1.5 text-[10px] font-bold align-middle text-white dark:bg-[#3B82F6]"
                  >
                    {{ activeFilterCount }}
                  </span>
                </p>
              </div>
              <button
                @click="filtersOpen = false"
                aria-label="Close filters"
                class="rounded-lg p-2 text-[#475569] transition hover:bg-[#F3F4F6] hover:text-[#0F172A] active:scale-95 dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
              >
                <X class="h-5 w-5" />
              </button>
            </div>

            <!-- Body -->
            <div class="flex-1 space-y-6 overflow-y-auto px-6 py-6">

              <!-- Price -->
              <section>
                <h3 class="mb-4 text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                  Price range
                </h3>
                <div class="flex items-center gap-2">
                  <input
                    v-model.number="minPrice"
                    type="number"
                    placeholder="Min"
                    min="0"
                    class="h-10 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15"
                  />
                  <span class="text-[14px] text-[#94A3B8] dark:text-[#64748B]">–</span>
                  <input
                    v-model.number="maxPrice"
                    type="number"
                    placeholder="Max"
                    min="0"
                    class="h-10 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15"
                  />
                </div>
              </section>

              <!-- Rating -->
              <section class="border-t border-[#E5E7EB] pt-6 dark:border-[#2E3548]">
                <h3 class="mb-4 text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                  Rating
                </h3>
                <div class="space-y-0.5">
                  <button
                    v-for="rating in [4, 3, 2]"
                    :key="rating"
                    type="button"
                    @click="minRating = minRating === rating ? null : rating"
                    class="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-[13px] font-medium transition"
                    :class="minRating === rating
                      ? 'bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]'
                      : 'text-[#475569] hover:bg-[#F3F4F6] dark:text-[#94A3B8] dark:hover:bg-[#1B202E]'"
                  >
                    <span class="flex items-center gap-1">
                      <span class="flex gap-0.5">
                        <span v-for="i in rating" :key="i" class="text-[#FBBF24]">★</span>
                      </span>
                      <span class="ml-1">& up</span>
                    </span>
                  </button>
                </div>
              </section>

              <!-- Availability -->
              <section class="border-t border-[#E5E7EB] pt-6 dark:border-[#2E3548]">
                <h3 class="mb-4 text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                  Availability
                </h3>
                <label class="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-[#475569] transition hover:bg-[#F3F4F6] dark:text-[#94A3B8] dark:hover:bg-[#1B202E]">
                  <input
                    type="checkbox"
                    v-model="inStockOnly"
                    class="h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#475569] dark:bg-[#1B202E]"
                  />
                  In stock only
                </label>
              </section>
            </div>

            <!-- Footer -->
            <div class="border-t border-[#E5E7EB] p-5 dark:border-[#2E3548]">
              <div class="flex gap-2.5">
                <button
                  v-if="activeFilterCount > 0"
                  type="button"
                  @click="resetFilters"
                  class="inline-flex h-11 flex-1 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-4 text-[13px] font-semibold text-[#475569] transition hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#94A3B8] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
                >
                  Clear all
                </button>
                <button
                  type="button"
                  @click="filtersOpen = false"
                  class="inline-flex h-11 flex-[2] items-center justify-center gap-2 rounded-lg bg-[#2563EB] text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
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

<style scoped>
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

.view-switch-enter-active { transition: opacity 0.22s ease, transform 0.22s ease; }
.view-switch-leave-active { transition: opacity 0.15s ease, transform 0.15s ease; }
.view-switch-enter-from { opacity: 0; transform: translateY(6px); }
.view-switch-leave-to { opacity: 0; transform: translateY(-4px); }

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