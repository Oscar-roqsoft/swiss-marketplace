<template>
  <article
    v-if="product"
    class="group relative flex overflow-hidden bg-white transition duration-300
           hover:-translate-y-1 hover:border-[#2563EB]/30
           hover:shadow-xl hover:shadow-[#0F172A]/5
           dark:bg-[#121621]
           dark:hover:border-[#3B82F6]/40 dark:hover:shadow-black/40"
    :class="[
      isList
        ? 'flex-row rounded-xl border border-[#E5E7EB] dark:border-[#2E3548]'
        : 'flex-col rounded-2xl border border-[#E5E7EB] dark:border-[#2E3548]'
    ]"
  >
    <!-- IMAGE -->
    <NuxtLink
      :to="product.id ? `/product/${product.id}` : '#'"
      class="block shrink-0"
      :class="isList ? 'w-40 sm:w-52' : ''"
      prefetch
    >
      <div
        class="relative overflow-hidden bg-[#F3F4F6] dark:bg-[#1B202E]"
        :class="isList ? 'h-full p-3' : 'aspect-square p-3'"
      >
        <img
          :src="product.image || '/images/placeholder.png'"
          :alt="product.name || 'Product image'"
          loading="lazy"
          decoding="async"
          width="400"
          height="400"
          class="h-full w-full object-contain transition duration-500 group-hover:scale-105"
        />

        <span
          v-if="product.badge"
          class="absolute left-2 top-2 rounded-md bg-[#2563EB] px-2 py-1
                 text-[9px] font-bold uppercase tracking-wider text-white shadow-sm"
        >
          {{ product.badge }}
        </span>

        <span
          v-if="discount"
          class="absolute bottom-2 right-2 rounded-md bg-[#10B981] px-1.5 py-0.5
                 text-[9px] font-bold text-white shadow-sm"
        >
          -{{ discount }}%
        </span>
      </div>
    </NuxtLink>

    <!-- DETAILS -->
    <div
      class="flex flex-1 flex-col"
      :class="isList ? 'justify-between gap-3 p-4 sm:p-5' : 'p-3 sm:p-4'"
    >
      <div>
        <NuxtLink :to="product.id ? `/product/${product.id}` : '#'" class="block" prefetch>
          <h3
            class="font-semibold text-[#0F172A] transition group-hover:text-[#2563EB]
                   dark:text-[#EDF1F7]"
            :class="isList
              ? 'text-base leading-snug tracking-tight sm:text-lg'
              : 'line-clamp-2 min-h-[32px] text-xs sm:text-sm'"
          >
            {{ product.name || 'Unnamed product' }}
          </h3>
        </NuxtLink>

        <!-- RATING -->
        <div class="mt-2 flex items-center gap-1.5">
          <Star class="h-3 w-3 fill-[#FBBF24] text-[#FBBF24]" />
          <span class="text-[11px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
            {{ product.rating ?? 0 }}
          </span>
          <span class="text-[11px] text-[#94A3B8] dark:text-[#64748B]">
            ({{ product.reviews ?? 0 }})
          </span>
        </div>

        <!-- DESCRIPTION (list only) -->
        <p
          v-if="isList"
          class="mt-3 line-clamp-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]"
        >
          {{
            product.description ||
            'High-quality product with fast shipping, secure checkout, and a 7-day return policy.'
          }}
        </p>
      </div>

      <!-- PRICE + CART -->
      <div :class="isList ? 'flex items-center flex-wrap justify-between gap-4' : ''">
        <div>
          <div class="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span
              class="font-extrabold tracking-tight text-[#0F172A] dark:text-[#EDF1F7]"
              :class="isList ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'"
            >
              {{ formatPrice(product.price) }}
            </span>

            <span
              v-if="product.oldPrice"
              class="text-[11px] text-[#94A3B8] line-through dark:text-[#64748B]"
            >
              {{ formatPrice(product.oldPrice) }}
            </span>
          </div>

          <span
            v-if="!isList"
            class="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-[#10B981]"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-[#10B981]"></span>
            In Stock
          </span>
        </div>

        <!-- CART BUTTON -->
        <div :class="isList ? '' : 'mt-3 flex justify-end'">
          <button
            type="button"
            :aria-label="`Add ${product.name} to cart`"
            :disabled="!product.id || adding"
            class="flex items-center justify-center gap-2 rounded-lg bg-[#2563EB]/10
                   text-[#2563EB] transition hover:bg-[#2563EB] hover:text-white
                   active:scale-90 disabled:cursor-not-allowed disabled:opacity-50
                   dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]"
            :class="isList ? 'h-10 px-4 text-sm font-semibold' : 'h-8 w-8 sm:h-9 sm:w-9'"
            @click.stop="onAddToCart"
          >
            <ShoppingCart :class="isList ? 'h-4 w-4' : 'h-3.5 w-3.5 sm:h-4 sm:w-4'" />
            <span v-if="isList">Add to cart</span>
          </button>
        </div>
      </div>
    </div>

    <!-- WISHLIST -->
    <button
      type="button"
      :disabled="!product.id || toggling"
      :aria-label="isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'"
      :aria-pressed="isWishlisted"
      class="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center
             rounded-full bg-white/95 text-[#475569] shadow-sm backdrop-blur-sm transition
             hover:scale-110 hover:text-[#EF4444]
             dark:bg-[#121621]/90 dark:text-[#94A3B8]"
      @click.stop="onToggleWishlist"
    >
      <Heart
        class="h-3.5 w-3.5 transition"
        :class="isWishlisted ? 'fill-current text-[#EF4444]' : ''"
      />
    </button>
  </article>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Star, ShoppingCart, Heart } from 'lucide-vue-next'

import { useCartActions } from '~/composables/actions/cart'
import { useWishlistStore } from '@/stores/wishlist'
import { useWishlistActions } from '~/composables/actions/wishlist'

const props = defineProps({
  product: { type: Object, required: true },
  layout: { type: String, default: 'grid' },
})

const cartActions = useCartActions()
const wishlist = useWishlistStore()
const wishlistActions = useWishlistActions()

// ─── Tiny per-card busy flags ──────────────────────
// We don't need them to *block* the click (the store is
// optimistic) — just to prevent accidental double-fires
// on the same card if the user taps fast.
const adding = ref(false)
const toggling = ref(false)

// ─── Layout ────────────────────────────────────────
const isList = computed(() => props.layout === 'list')

// ─── Wishlist status — O(1) via the store's Set ────
const isWishlisted = computed(() => {
  const id = props.product?.id
  return id ? wishlist.has(id) : false
})

// ─── Discount ──────────────────────────────────────
const discount = computed(() => {
  const price = Number(props.product?.price)
  const oldPrice = Number(props.product?.oldPrice)
  if (!price || !oldPrice || oldPrice <= price) return 0
  return Math.round(((oldPrice - price) / oldPrice) * 100)
})

// ─── Price formatter ───────────────────────────────
// Use Intl.NumberFormat once at module load — much faster
// than re-creating per render
const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
})
const formatPrice = (n) => priceFormatter.format(Number(n) || 0)

// ─── Handlers — fire-and-forget, no await ──────────
const onAddToCart = async () => {
  if (!props.product?.id || adding.value) return
  adding.value = true
  try {
    const res = await cartActions.add(props.product, 1)
    if (res?.error === 'AUTH_REQUIRED') {
      navigateTo('/login')
    }
  } catch (e) {
    console.error('[card:add] error', e)
  } finally {
    adding.value = false
  }
}

const onToggleWishlist = async () => {
  if (!props.product?.id || toggling.value) return
  toggling.value = true
  try {
    const res = await wishlistActions.toggle(props.product)
    if (res?.error === 'AUTH_REQUIRED') {
      navigateTo('/login')
    }
  } catch (e) {
    console.error('[card:wishlist] error', e)
  } finally {
    toggling.value = false
  }
}
</script>
