<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-8 sm:px-6 lg:px-10 lg:py-10 dark:bg-[#080B14]">
    <div class="mx-auto max-w-[1600px]">

      <!-- Page header -->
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
            <span class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">{{ total }}</span>
            {{ total === 1 ? 'product' : 'products' }} found
            <template v-if="activeCount > 0">
              <span class="mx-2">·</span>
              <span class="font-medium text-[#2563EB] dark:text-[#60A5FA]">{{ activeCount }} filter{{ activeCount === 1 ? '' : 's' }} applied</span>
            </template>
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            @click="filtersOpen = true"
            class="group inline-flex h-11 items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 text-sm font-semibold text-[#0F172A] shadow-sm transition hover:border-[#2563EB]/50 hover:shadow-md active:scale-[0.98] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#3B82F6]/50"
          >
            <SlidersHorizontal class="h-4 w-4 transition group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA]" />
            Filters
            <span
              v-if="activeCount > 0"
              class="ml-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#2563EB] px-1.5 text-[10px] font-bold text-white dark:bg-[#3B82F6]"
            >
              {{ activeCount }}
            </span>
          </button>

          <SortDropdown v-model="filters.sortBy" />

          <div class="hidden items-center gap-1 rounded-xl border border-[#E5E7EB] bg-white p-1 shadow-sm dark:border-[#2E3548] dark:bg-[#121621] lg:flex">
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

      <!-- Active filters -->
      <div v-if="activeCount > 0" class="mb-6 flex flex-wrap items-center gap-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">Active</span>

        <button
          v-for="cat in filters.categories"
          :key="cat"
          type="button"
          @click="filters.categories = filters.categories.filter((c) => c !== cat)"
          class="group inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/5 px-3 py-1 text-xs font-semibold text-[#2563EB] transition hover:border-[#2563EB]/60 hover:bg-[#2563EB]/10 dark:border-[#3B82F6]/40 dark:bg-[#3B82F6]/10 dark:text-[#60A5FA]"
        >
          {{ categoryLabel(cat) }}
          <X class="h-3 w-3 opacity-70 group-hover:opacity-100" />
        </button>

        <button
          v-if="filters.priceMin != null || filters.priceMax != null"
          type="button"
          @click="clearPriceRange"
          class="group inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/5 px-3 py-1 text-xs font-semibold text-[#2563EB] transition hover:border-[#2563EB]/60 hover:bg-[#2563EB]/10 dark:border-[#3B82F6]/40 dark:bg-[#3B82F6]/10 dark:text-[#60A5FA]"
        >
          {{ filters.priceMin ?? '0' }} – {{ filters.priceMax ?? '∞' }}
          <X class="h-3 w-3 opacity-70 group-hover:opacity-100" />
        </button>

        <button
          v-if="filters.minRating != null"
          type="button"
          @click="clearRating"
          class="group inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/5 px-3 py-1 text-xs font-semibold text-[#2563EB] transition hover:border-[#2563EB]/60 hover:bg-[#2563EB]/10 dark:border-[#3B82F6]/40 dark:bg-[#3B82F6]/10 dark:text-[#60A5FA]"
        >
          {{ filters.minRating }}★ & up
          <X class="h-3 w-3 opacity-70 group-hover:opacity-100" />
        </button>

        <button
          v-if="filters.inStockOnly"
          type="button"
          @click="clearInStock"
          class="group inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/5 px-3 py-1 text-xs font-semibold text-[#2563EB] transition hover:border-[#2563EB]/60 hover:bg-[#2563EB]/10 dark:border-[#3B82F6]/40 dark:bg-[#3B82F6]/10 dark:text-[#60A5FA]"
        >
          In stock only
          <X class="h-3 w-3 opacity-70 group-hover:opacity-100" />
        </button>

        <button
          type="button"
          @click="reset"
          class="ml-1 text-xs font-semibold text-[#475569] underline-offset-4 transition hover:text-[#2563EB] hover:underline dark:text-[#94A3B8] dark:hover:text-[#60A5FA]"
        >
          Clear all
        </button>
      </div>

      <!-- Loading skeleton -->
      <div
        v-if="products.loading && products.items.length === 0"
        class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-5"
      >
        <div
          v-for="i in 12"
          :key="i"
          class="flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white dark:border-[#2E3548] dark:bg-[#121621]"
        >
          <div class="aspect-square animate-pulse bg-[#F3F4F6] dark:bg-[#1B202E]" />
          <div class="space-y-2 p-3 sm:p-4">
            <div class="h-3 w-4/5 animate-pulse rounded bg-[#F3F4F6] dark:bg-[#1B202E]" />
            <div class="h-3 w-3/5 animate-pulse rounded bg-[#F3F4F6] dark:bg-[#1B202E]" />
            <div class="h-4 w-1/2 animate-pulse rounded bg-[#F3F4F6] dark:bg-[#1B202E]" />
          </div>
        </div>
      </div>

      <!-- Empty state -->
      <div
        v-else-if="filteredProducts.length === 0"
        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-24 text-center dark:border-[#2E3548] dark:bg-[#121621]"
      >
        <div class="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB] dark:from-[#1E3A8A]/30 dark:to-[#1E3A8A]/10 dark:text-[#60A5FA]">
          <Package class="h-9 w-9" />
        </div>
        <h3 class="text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#EDF1F7]">
          {{ activeCount > 0 ? 'No products match your filters' : 'No products available' }}
        </h3>
        <p class="mt-1.5 max-w-sm text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          {{ activeCount > 0 ? 'Try removing a filter or two to see more results.' : 'Check back soon for new products.' }}
        </p>
        <button
          v-if="activeCount > 0"
          type="button"
          @click="reset"
          class="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
        >
          Clear all filters
        </button>
      </div>

      <!-- Products grid/list -->
      <Transition v-else name="view-switch" mode="out-in">
        <div
          v-if="view === 'grid'"
          key="grid"
          class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-5"
        >
          <ProductCard
            v-for="product in pagedProducts"
            :key="product.id"
            :product="product"
            :is-wishlisted="isWishlisted(product)"
            @add-to-cart="onAddToCart"
            @toggle-wishlist="onToggleWishlist"
          />
        </div>

        <div v-else key="list" class="space-y-3">
          <ProductCard
            v-for="product in products.items"
            :key="product.id"
            :product="product"
            :is-wishlisted="isWishlisted(product)"
            layout="list"
            @add-to-cart="onAddToCart"
            @toggle-wishlist="onToggleWishlist"
          />
        </div>
      </Transition>

      <!-- Pagination -->
      <nav
        v-if="totalPages > 1"
        class="mt-10 flex flex-col items-center gap-3"
        aria-label="Pagination"
      >
        <div class="flex items-center gap-1.5">
          <button
            type="button"
            :disabled="page <= 1"
            @click="goToPage(page - 1)"
            aria-label="Previous page"
            class="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#475569] transition hover:border-[#2563EB] hover:text-[#2563EB] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#94A3B8] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
          >
            <ChevronLeft class="h-4 w-4" />
          </button>

          <button
            v-for="n in totalPages"
            :key="n"
            type="button"
            @click="goToPage(n)"
            class="flex h-10 min-w-[40px] items-center justify-center rounded-xl px-3 text-sm font-semibold transition"
            :class="n === page
              ? 'bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/25 dark:bg-[#3B82F6]'
              : 'border border-[#E5E7EB] bg-white text-[#475569] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#94A3B8] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]'"
          >
            {{ n }}
          </button>

          <button
            type="button"
            :disabled="page >= totalPages"
            @click="goToPage(page + 1)"
            aria-label="Next page"
            class="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#475569] transition hover:border-[#2563EB] hover:text-[#2563EB] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#94A3B8] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
          >
            <ChevronRight class="h-4 w-4" />
          </button>
        </div>
        <p class="text-xs text-[#94A3B8] dark:text-[#64748B]">
          Page {{ page }} of {{ totalPages }}
        </p>
      </nav>
    </div>

    <!-- Filter drawer -->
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
            <div class="flex h-[68px] items-center justify-between border-b border-[#E5E7EB] px-6 dark:border-[#2E3548]">
              <div>
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                  Refine results
                </p>
                <p class="mt-0.5 text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#EDF1F7]">
                  Filters
                  <span
                    v-if="activeCount > 0"
                    class="ml-1.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#2563EB] px-1.5 text-[10px] font-bold align-middle text-white dark:bg-[#3B82F6]"
                  >
                    {{ activeCount }}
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

            <div class="flex-1 overflow-y-auto px-6 py-6">
              <FilterPanel :categories="categoriesWithCounts" />
            </div>

            <div class="border-t border-[#E5E7EB] p-5 dark:border-[#2E3548]">
              <div class="flex gap-2.5">
                <button
                  v-if="activeCount > 0"
                  type="button"
                  @click="reset"
                  class="inline-flex h-12 flex-1 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white px-4 text-sm font-semibold text-[#475569] transition hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#94A3B8] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
                >
                  Clear all
                </button>
                <button
                  type="button"
                  @click="filtersOpen = false"
                  class="inline-flex h-12 flex-[2] items-center justify-center gap-2 rounded-xl bg-[#2563EB] text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
                >
                  Show {{ total }} {{ total === 1 ? 'result' : 'results' }}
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
  LayoutGrid, List,
} from 'lucide-vue-next'

import { useProductsStore } from '@/stores/products'
import { useProductsActions } from '@/composables/actions/products'
import { useCategoriesStore } from '@/stores/categories'
import { useCategoriesActions } from '@/composables/actions/categories'
import { useCartActions } from '~/composables/actions/cart'
import { useWishlistStore } from '@/stores/wishlist'
import { useWishlistActions } from '~/composables/actions/wishlist'
import { useAuthStore } from '@/stores/auth'
import { useProductFilters } from '~/composables/useProductFilters'

const products = useProductsStore()
const productsActions = useProductsActions()
const categoriesStore = useCategoriesStore()
const categoriesActions = useCategoriesActions()
const cartActions = useCartActions()
const wishlist = useWishlistStore()
const wishlistActions = useWishlistActions()
const auth = useAuthStore()
const { filters, reset, activeCount } = useProductFilters()

const route = useRoute()
const view = ref('grid')
const filtersOpen = ref(false)
const page = ref(1)
const perPage = 12
const isDesktop = ref(false)
const searchQuery = ref('')

// ─── 1. Fetch ALL products ONCE on mount (no filters) ─────
const loadAllProducts = async () => {
  // Use a big limit so we have the full catalog in `products.items`
  await productsActions.fetchProducts({ limit: 1000, page: 1 })
}

const filteredProducts = computed(() => {
  let list = [...products.items]

  const q = filters.search.trim().toLowerCase()
  if (q) {
    list = list.filter((p) => {
      const haystack = [
        p.name,
        p.brand,
        p.description,
        p.sku,
        p.category?.name,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }


  // Categories
  if (filters.categories.length) {
    const set = new Set(filters.categories)
    list = list.filter((p) => p.category && set.has(p.category.slug))
  }

  // Price
  if (filters.priceMin != null) list = list.filter((p) => p.price >= filters.priceMin)
  if (filters.priceMax != null) list = list.filter((p) => p.price <= filters.priceMax)

  // Rating
  if (filters.minRating != null) list = list.filter((p) => p.rating >= filters.minRating)

  // Stock
  if (filters.inStockOnly) list = list.filter((p) => p.stock > 0)

  // Sort
  switch (filters.sortBy) {
    case 'price-asc':  list.sort((a, b) => a.price - b.price); break
    case 'price-desc': list.sort((a, b) => b.price - a.price); break
    case 'rating':     list.sort((a, b) => b.rating - a.rating); break
    case 'newest':     list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break
    // 'featured' → keep store order
  }

  return list
})

// ─── 3. Client-side pagination ───────────────────────────
const total = computed(() => filteredProducts.value.length)
const totalPages = computed(() => Math.max(1, Math.ceil(total.value / perPage)))

const pagedProducts = computed(() => {
  const start = (page.value - 1) * perPage
  return filteredProducts.value.slice(start, start + perPage)
})

// ─── 4. Reset to page 1 whenever filters change ──────────
watch(
  () => [
    filters.categories.join(','),
    filters.priceMin,
    filters.priceMax,
    filters.minRating,
    filters.inStockOnly,
    filters.sortBy,
  ],
  () => {
    page.value = 1
  }
)
watch(searchQuery, (q) => {
  // Only mirror to filters when the shop page is active
  if (route.path === '/shop') filters.search = q
})

// When arriving at /shop with ?q=… in URL, seed the input
watch(
  () => route.query.q,
  (q) => {
    if (typeof q === 'string') searchQuery.value = q
  },
  { immediate: true }
)
// Keep page in range when filters shrink the list
watch(totalPages, (tp) => {
  if (page.value > tp) page.value = tp
})

// ─── Pagination ──────────────────────────────────────────
const goToPage = (n) => {
  const target = Math.max(1, Math.min(totalPages.value, n))
  if (target === page.value) return
  page.value = target
  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
}

// ─── Chips ───────────────────────────────────────────────
const clearPriceRange = () => { filters.priceMin = null; filters.priceMax = null }
const clearRating     = () => { filters.minRating = null }
const clearInStock    = () => { filters.inStockOnly = false }

// ─── Lifecycle ───────────────────────────────────────────
onMounted(async () => {
  const saved = localStorage.getItem('shop-view')
  if (saved === 'grid' || saved === 'list') view.value = saved
  updateViewport()
  window.addEventListener('resize', updateViewport)

  await Promise.all([
    categoriesActions.fetchCategories(),
    loadAllProducts(),
  ])

  if (auth.token) {
    await wishlistActions.fetchWishlist().catch(() => {})
  }

  document.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateViewport)
  document.removeEventListener('keydown', onKey)
})

watch(view, (v) => {
  if (typeof localStorage !== 'undefined') localStorage.setItem('shop-view', v)
})

watch(filtersOpen, (open) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = open ? 'hidden' : ''
})

const updateViewport = () => {
  if (typeof window !== 'undefined') isDesktop.value = window.innerWidth >= 1024
}
const onKey = (e) => { if (e.key === 'Escape') filtersOpen.value = false }

const onAddToCart = async (p) => { await cartActions.add(p, 1) }
const onToggleWishlist = async (p) => { await wishlistActions.toggle(p) }
const isWishlisted = (p) => wishlist.has(p.id)

const categoryLabel = (slug) =>
  categoriesStore.categories.find((c) => c.slug === slug)?.name || slug

const categoriesWithCounts = computed(() =>
  categoriesStore.categories.map((c) => ({
    name: c.name,
    slug: c.slug,
    count: c.count || 0,
  }))
)
</script>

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