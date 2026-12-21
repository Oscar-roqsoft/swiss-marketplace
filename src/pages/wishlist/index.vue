<script setup>
import { computed, onMounted } from 'vue'
import {
  Heart, ShoppingCart, Trash2, ChevronRight, ArrowRight, Star,
} from 'lucide-vue-next'

// ─── Explicit imports ──────────────────────────────────
import { useWishlistStore } from '@/stores/wishlist'
import { useWishlistActions } from '@/composables/actions/wishlist'
import { useCartActions } from '@/composables/actions/cart'
import { useAuthStore } from '@/stores/auth'
import {useCurrency} from '@/composables/utils/useCurrency'

definePageMeta({ middleware: 'auth' })

const auth = useAuthStore()
const wishlist = useWishlistStore()
const wishlistActions = useWishlistActions()
const cartActions = useCartActions()
const { formatPrice } = useCurrency()

// ─── Fetch on mount ────────────────────────────────────
onMounted(async () => {
  await wishlistActions.fetchWishlist()
})

// ─── Computed ──────────────────────────────────────────
const items = computed(() => wishlist.products)
const isLoading = computed(() => wishlist.loading && wishlist.isEmpty)

// ─── Handlers ──────────────────────────────────────────
const moveToCart = async (item) => {
  await cartActions.add(
    {
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    },
    1
  )
  await wishlistActions.remove(item.id)
}

const removeItem = async (item) => {
  await wishlistActions.remove(item.id)
}

const clearAll = async () => {
  if (!confirm('Remove all items from your wishlist?')) return
  await wishlistActions.clear()
}

// ─── Discount helper ───────────────────────────────────
const discountPct = (price, oldPrice) =>
  oldPrice && oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0
</script>

<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-8 sm:px-6 lg:px-10 lg:py-10 dark:bg-[#080B14]">
    <div class="mx-auto max-w-[1600px]">

      <!-- Breadcrumb -->
      <nav class="mb-6 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
        <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
        <ChevronRight class="h-3.5 w-3.5" />
        <span class="text-[#0F172A] dark:text-[#EDF1F7]">Wishlist</span>
      </nav>

      <!-- Header -->
      <div class="mb-8 flex flex-col gap-4 border-b border-[#E5E7EB] pb-6 dark:border-[#2E3548] sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div class="flex items-center gap-2.5">
            <Heart class="h-6 w-6 fill-[#EF4444] text-[#EF4444] dark:fill-[#F87171] dark:text-[#F87171]" />
            <h1 class="text-[28px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
              Wishlist
            </h1>
          </div>
          <p class="mt-2 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
            <template v-if="wishlist.count > 0">
              <span class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">{{ wishlist.count }}</span>
              {{ wishlist.count === 1 ? 'item' : 'items' }} saved for later
            </template>
            <template v-else>
              Your saved items will appear here
            </template>
          </p>
        </div>

        <button
          v-if="wishlist.count > 0"
          type="button"
          @click="clearAll"
          class="inline-flex h-10 w-fit items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 text-[13px] font-medium text-[#64748B] transition hover:border-[#EF4444] hover:text-[#EF4444] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#94A3B8] dark:hover:border-[#F87171] dark:hover:text-[#F87171]"
        >
          <Trash2 class="h-3.5 w-3.5" />
          Clear wishlist
        </button>
      </div>

      <!-- Loading skeleton -->
      <div v-if="isLoading" class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-5">
        <div
          v-for="i in 5"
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

      <!-- Empty -->
      <div
        v-else-if="wishlist.isEmpty"
        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-24 text-center dark:border-[#2E3548] dark:bg-[#121621]"
      >
        <div class="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FEF2F2] to-[#FEE2E2] dark:from-[#7F1D1D]/30 dark:to-[#7F1D1D]/10">
          <Heart class="h-9 w-9 text-[#EF4444] dark:text-[#F87171]" />
        </div>
        <h2 class="text-[17px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
          Your wishlist is empty
        </h2>
        <p class="mt-1.5 max-w-sm text-[14px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          Tap the heart icon on any product to save it here for later.
        </p>
        <NuxtLink
          to="/shop"
          class="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-6 text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
        >
          Start shopping
          <ArrowRight class="h-4 w-4" />
        </NuxtLink>
      </div>

      <!-- Wishlist grid -->
      <div
        v-else
        class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-5"
      >
        <div
          v-for="item in items"
          :key="item.id"
          class="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#2563EB]/30 hover:shadow-xl hover:shadow-[#0F172A]/5 dark:border-[#2E3548] dark:bg-[#121621] dark:hover:border-[#3B82F6]/40 dark:hover:shadow-black/40"
        >
          <!-- Image -->
          <NuxtLink :to="`/product/${item.id}`" class="block">
            <div class="relative aspect-square overflow-hidden bg-[#F3F4F6] p-3 dark:bg-[#1B202E]">
              <img
                :src="item.image"
                :alt="item.name"
                loading="lazy"
                class="h-full w-full object-contain transition duration-500 group-hover:scale-105"
              />

              <span
                v-if="item.badge"
                class="absolute left-2 top-2 rounded-md bg-[#2563EB] px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-white shadow-sm dark:bg-[#3B82F6]"
              >
                {{ item.badge }}
              </span>

              <span
                v-if="item.oldPrice"
                class="absolute bottom-2 right-2 rounded-md bg-[#10B981] px-1.5 py-0.5 text-[9px] font-bold text-white shadow-sm dark:bg-[#34D399] dark:text-[#080B14]"
              >
                −{{ discountPct(item.price, item.oldPrice) }}%
              </span>
            </div>
          </NuxtLink>

          <!-- Details -->
          <div class="flex flex-1 flex-col p-3 sm:p-4">
            <NuxtLink :to="`/product/${item.id}`" class="block">
              <h3 class="line-clamp-2 min-h-[32px] text-xs font-semibold text-[#0F172A] transition group-hover:text-[#2563EB] sm:text-sm dark:text-[#EDF1F7] dark:group-hover:text-[#60A5FA]">
                {{ item.name }}
              </h3>
            </NuxtLink>

            <!-- Rating -->
            <div class="mt-2 flex items-center gap-1">
              <Star class="h-3 w-3 fill-[#FBBF24] text-[#FBBF24]" />
              <span class="text-[11px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                {{ item.rating }}
              </span>
              <span class="text-[11px] text-[#94A3B8] dark:text-[#64748B]">
                ({{ item.reviews }})
              </span>
            </div>

            <!-- Price -->
            <div class="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span class="text-sm font-extrabold text-[#0F172A] sm:text-base dark:text-[#EDF1F7]">
                {{ formatPrice(item.price) }}
              </span>
              <span
                v-if="item.oldPrice"
                class="text-[11px] text-[#94A3B8] line-through dark:text-[#64748B]"
              >
                {{ formatPrice(item.oldPrice) }}
              </span>
            </div>

            <!-- Actions -->
            <div class="mt-auto flex items-center gap-2 pt-3">
              <button
                type="button"
                @click="moveToCart(item)"
                class="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#2563EB]/10 text-xs font-semibold text-[#2563EB] transition hover:bg-[#2563EB] hover:text-white active:scale-[0.98] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA] dark:hover:bg-[#3B82F6] dark:hover:text-white"
              >
                <ShoppingCart class="h-3.5 w-3.5" />
                Add to cart
              </button>
            </div>
          </div>

          <!-- Remove (floating) -->
          <button
            type="button"
            :aria-label="`Remove ${item.name} from wishlist`"
            @click="removeItem(item)"
            class="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#EF4444] shadow-sm backdrop-blur-sm transition hover:scale-110 hover:bg-[#EF4444] hover:text-white dark:bg-[#121621]/90 dark:text-[#F87171] dark:hover:bg-[#F87171] dark:hover:text-white"
          >
            <Heart class="h-3.5 w-3.5 fill-current" />
          </button>
        </div>
      </div>

    </div>
  </div>
</template>