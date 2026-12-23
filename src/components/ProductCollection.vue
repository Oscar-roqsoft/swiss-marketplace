<template>
    <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-8 sm:px-6 lg:px-10 lg:py-10 dark:bg-[#080B14]">
      <div class="mx-auto max-w-[1600px]">
  
        <!-- Breadcrumb -->
        <nav class="mb-6 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
          <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
          <ChevronRight class="h-3.5 w-3.5" />
          <span class="text-[#0F172A] dark:text-[#EDF1F7]">{{ title }}</span>
        </nav>
  
        <!-- Hero -->
        <div class="mb-8 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white dark:border-[#2E3548] dark:bg-[#121621]">
          <div class="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
  
            <!-- Decorative -->
            <div
              class="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl"
              :style="{ backgroundColor: accentColor + '15' }"
            />
  
            <div class="relative flex items-center gap-4">
              <div
                class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
                :style="{ backgroundColor: accentColor + '15', color: accentColor }"
              >
                <component :is="icon" class="h-7 w-7" />
              </div>
              <div>
                <h1 class="text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#0F172A] sm:text-[30px] dark:text-[#EDF1F7]">
                  {{ title }}
                </h1>
                <p class="mt-1 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
                  {{ subtitle }} · {{ products.length }} {{ products.length === 1 ? 'product' : 'products' }}
                </p>
              </div>
            </div>
  
            <NuxtLink
              to="/shop"
              class="relative inline-flex h-10 w-fit items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 text-[13px] font-semibold text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
            >
              All products
              <ChevronRight class="h-3.5 w-3.5" />
            </NuxtLink>
          </div>
        </div>
  
        <!-- Toolbar -->
        <div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p class="text-[14px] text-[#64748B] dark:text-[#94A3B8]">
            <span class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">{{ products.length }}</span>
            {{ products.length === 1 ? 'product' : 'products' }}
          </p>
  
          <div class="flex flex-wrap items-center gap-2">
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
  
        <!-- Empty -->
        <div
          v-if="sorted.length === 0"
          class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-20 text-center dark:border-[#2E3548] dark:bg-[#121621]"
        >
          <div class="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB] dark:from-[#1E3A8A]/30 dark:to-[#1E3A8A]/10 dark:text-[#60A5FA]">
            <Package class="h-9 w-9" />
          </div>
          <h2 class="text-[17px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
            No products yet
          </h2>
          <p class="mt-1.5 max-w-sm text-[14px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
            Check back soon — we're adding new products all the time.
          </p>
          <NuxtLink
            to="/shop"
            class="mt-6 inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
          >
            Browse all products
          </NuxtLink>
        </div>
  
        <!-- Grid / list -->
        <Transition name="view-switch" mode="out-in">
          <div
            v-if="view === 'grid'"
            key="grid"
            class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-5"
          >
            <ProductCard
              v-for="p in sorted"
              :key="p.id"
              :product="p"
              :is-wishlisted="isWishlisted(p)"
              @add-to-cart="onAddToCart"
              @toggle-wishlist="onToggleWishlist"
            />
          </div>
  
          <div v-else key="list" class="space-y-3">
            <ProductCard
              v-for="p in sorted"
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
    </div>
  </template>
  
  <script setup>
  import { ref, computed, onMounted, watch } from 'vue'
  import { ChevronRight, LayoutGrid, List, Package } from 'lucide-vue-next'
  
  // ─── Explicit imports ─────────────────────────────────
  import { useCartActions } from '@/composables/actions/cart'
  import { useWishlistStore } from '@/stores/wishlist'
  import { useWishlistActions } from '@/composables/actions/wishlist'
  import { useAuthStore } from '@/stores/auth'
  
  const props = defineProps({
    title:       { type: String, required: true },
    subtitle:    { type: String, required: true },
    icon:        { type: [Object, Function], required: true },
    accentColor: { type: String, default: '#2563EB' },
    products:    { type: Array, required: true },
    defaultSort: { type: String, default: 'featured' },
  })
  
  const cartActions = useCartActions()
  const wishlist = useWishlistStore()
  const wishlistActions = useWishlistActions()
  const auth = useAuthStore()
  
  // ─── Sort + view state ────────────────────────────────
  const sortBy = ref(props.defaultSort)
  const view = ref('grid')
  
  const sortOptions = [
    { label: 'Featured',          value: 'featured' },
    { label: 'Price: Low → High', value: 'price-asc' },
    { label: 'Price: High → Low', value: 'price-desc' },
    { label: 'Highest rated',     value: 'rating' },
    { label: 'Newest',            value: 'newest' },
  ]
  
  // ─── View persistence ─────────────────────────────────
  onMounted(() => {
    const saved = localStorage.getItem('collection-view')
    if (saved === 'grid' || saved === 'list') view.value = saved
  })
  
  watch(view, (v) => {
    if (typeof localStorage !== 'undefined') localStorage.setItem('collection-view', v)
  })
  
  // ─── Sorted list (pure, no network) ───────────────────
  const sorted = computed(() => {
    const list = [...props.products]
    const s = sortBy.value
    if (s === 'price-asc')  list.sort((a, b) => a.price - b.price)
    if (s === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (s === 'rating')     list.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    if (s === 'newest') {
      list.sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
      )
    }
    return list
  })
  
  // ─── Cart + wishlist handlers ─────────────────────────
  // NOTE: If your ProductCard calls the actions itself
  // (newer version), these parent handlers are dead code
  // and can be removed. If ProductCard still emits
  // `add-to-cart`/`toggle-wishlist`, keep them.
  const onAddToCart = (p) => {
    if (!p?.id) return
    cartActions.add(p, 1)
  }
  
  const onToggleWishlist = (p) => {
    if (!p?.id) return
    wishlistActions.toggle(p)
  }
  
  const isWishlisted = (p) => (p?.id ? wishlist.has(p.id) : false)
  </script>
  
  <style scoped>
  .view-switch-enter-active { transition: opacity 0.22s ease, transform 0.22s ease; }
  .view-switch-leave-active { transition: opacity 0.15s ease, transform 0.15s ease; }
  .view-switch-enter-from { opacity: 0; transform: translateY(6px); }
  .view-switch-leave-to { opacity: 0; transform: translateY(-4px); }
  
  @media (prefers-reduced-motion: reduce) {
    .view-switch-enter-active,
    .view-switch-leave-active {
      transition-duration: 0.01ms !important;
    }
  }
  </style>