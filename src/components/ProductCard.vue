<template>
    <article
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
  
      <!-- ===== IMAGE ===== -->
      <NuxtLink
        :to="`/product/${product.id}`"
        class="block shrink-0"
        :class="isList ? 'w-40 sm:w-52' : ''"
      >
        <div
          class="relative overflow-hidden bg-[#F3F4F6] dark:bg-[#1B202E]"
          :class="isList ? 'h-full p-3' : 'aspect-square p-3'"
        >
          <img
            :src="product.image"
            :alt="product.name"
            loading="lazy"
            class="h-full w-full object-contain transition duration-500 group-hover:scale-105"
          />
  
          <span
            v-if="product.badge"
            class="absolute left-2 top-2 rounded-md bg-[#2563EB] px-2 py-1
                   text-[9px] font-bold uppercase tracking-wider text-white shadow-sm
                   dark:bg-[#3B82F6]"
          >
            {{ product.badge }}
          </span>
  
          <span
            v-if="discount"
            class="absolute bottom-2 right-2 rounded-md bg-[#10B981] px-1.5 py-0.5
                   text-[9px] font-bold text-white shadow-sm
                   dark:bg-[#34D399] dark:text-[#080B14]"
          >
            -{{ discount }}%
          </span>
        </div>
      </NuxtLink>
  
      <!-- ===== DETAILS ===== -->
      <div
        class="flex flex-1 flex-col"
        :class="isList ? 'justify-between gap-3 p-4 sm:p-5' : 'p-3 sm:p-4'"
      >
        <!-- Top: name + rating + description (list only) -->
        <div>
  
          <NuxtLink :to="`/product/${product.id}`" class="block">
            <h3
              class="font-semibold text-[#0F172A] transition group-hover:text-[#2563EB]
                     dark:text-[#EDF1F7] dark:group-hover:text-[#60A5FA]"
              :class="isList
                ? 'text-base leading-snug tracking-tight sm:text-lg'
                : 'line-clamp-2 min-h-[32px] text-xs sm:text-sm'"
            >
              {{ product.name }}
            </h3>
          </NuxtLink>
  
          <!-- Rating -->
          <div class="mt-2 flex items-center gap-1.5">
            <Star class="h-3 w-3 fill-[#FBBF24] text-[#FBBF24]" />
            <span class="text-[11px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              {{ product.rating }}
            </span>
            <span class="text-[11px] text-[#94A3B8] dark:text-[#64748B]">
              ({{ product.reviews }})
            </span>
          </div>
  
          <!-- List-only: description -->
          <p
            v-if="isList"
            class="mt-3 line-clamp-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]"
          >
            {{ product.description || 'High-quality product with fast shipping, secure checkout, and a 7-day return policy.' }}
          </p>
        </div>
  
        <!-- Bottom: price + cart -->
        <div :class="isList ? 'flex items-center justify-between gap-4' : ''">
  
          <!-- Price block -->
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
  
            <!-- In stock — grid mode only -->
            <span
              v-if="!isList"
              class="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold
                     text-[#10B981] dark:text-[#34D399]"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-[#10B981] dark:bg-[#34D399]"></span>
              In Stock
            </span>
          </div>
  
          <!-- Cart button -->
          <div :class="isList ? '' : 'mt-3 flex justify-end'">
            <button
              type="button"
              :aria-label="`Add ${product.name} to cart`"
              class="flex items-center justify-center gap-2 rounded-lg bg-[#2563EB]/10
                     text-[#2563EB] transition hover:bg-[#2563EB] hover:text-white
                     active:scale-90
                     dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]
                     dark:hover:bg-[#3B82F6] dark:hover:text-white"
              :class="isList ? 'h-10 px-4 text-sm font-semibold' : 'h-8 w-8 sm:h-9 sm:w-9'"
              @click.stop="$emit('add-to-cart', product)"
            >
              <ShoppingCart :class="isList ? 'h-4 w-4' : 'h-3.5 w-3.5 sm:h-4 sm:w-4'" />
              <span v-if="isList">Add to cart</span>
            </button>
          </div>
        </div>
      </div>
  
      <!-- ===== WISHLIST ===== -->
      <button
        type="button"
        :aria-label="wishlist.has(product.id) ? 'Remove from wishlist' : 'Add to wishlist'"
        class="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center
              rounded-full bg-white/95 text-[#475569] shadow-sm backdrop-blur-sm transition
              hover:scale-110 hover:text-[#EF4444]
              dark:bg-[#121621]/90 dark:text-[#94A3B8] dark:hover:text-[#F87171]"
        @click.stop="onToggleWishlist"
      >
        <Heart
          class="h-3.5 w-3.5"
          :class="wishlist.has(product.id) ? 'fill-current text-[#EF4444] dark:text-[#F87171]' : ''"
        />
      </button>
    </article>
  </template>
  
  <script setup>
  import { computed } from 'vue'
  import { Star, ShoppingCart, Heart } from 'lucide-vue-next'
  
  const props = defineProps({
    product:      { type: Object, required: true },
    isWishlisted: { type: Boolean, default: false },
    layout:       { type: String, default: 'grid' }
  })
  
  const cart = useCartStore()
  const wishlist = useWishlistStore()
  
  const onAddToCart = () => {
    cart.add({
      id:    props.product.id,
      name:  props.product.name,
      price: props.product.price,
      image: props.product.image
    })
  }
  
  const onToggleWishlist = () => {
    wishlist.toggle({
      id:       props.product.id,
      name:     props.product.name,
      price:    props.product.price,
      oldPrice: props.product.oldPrice,
      rating:   props.product.rating,
      reviews:  props.product.reviews,
      image:    props.product.image,
      badge:    props.product.badge
    })
  }
  
  const isList = computed(() => props.layout === 'list')
  const discount = computed(() =>
    props.product.oldPrice
      ? discountPct(props.product.price, props.product.oldPrice)
      : 0
  )
  </script>