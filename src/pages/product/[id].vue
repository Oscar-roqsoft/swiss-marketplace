

<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-8 sm:px-6 lg:px-10 lg:py-10 dark:bg-[#080B14]">
    <div class="mx-auto max-w-[1600px]">

      <!-- ============ BREADCRUMB ============ -->
      <nav class="mb-8 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
        <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
        <ChevronRight class="h-3.5 w-3.5" />
        <NuxtLink to="/shop" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Shop</NuxtLink>
        <ChevronRight class="h-3.5 w-3.5" />
        <span class="truncate text-[#0F172A] dark:text-[#EDF1F7]">{{ product.name }}</span>
      </nav>

      <!-- ============ MAIN GRID ============ -->
      <div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-12">

        <!-- ===== Gallery ===== -->
        <div class="min-w-0">
          <ProductGallery :images="product.images" :alt="product.name" :discount="discount" />
        </div>

        <!-- ===== Details ===== -->
        <div class="min-w-0">

          <!-- Brand -->
          <p class="text-xs font-semibold uppercase tracking-[0.08em] text-[#64748B] dark:text-[#94A3B8]">
            {{ product.brand }}
          </p>

          <!-- Title -->
          <h1 class="mt-2.5 text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0F172A] sm:text-[30px] lg:text-[34px] dark:text-[#EDF1F7]">
            {{ product.name }}
          </h1>

          <!-- Rating + stock row -->
          <div class="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
            <div class="flex items-center gap-1">
              <Star class="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]" />
              <span class="font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">{{ product.rating }}</span>
              <span class="text-[#94A3B8] dark:text-[#64748B]">({{ product.reviews }})</span>
            </div>

            <span class="text-[#CBD5E1] dark:text-[#475569]">·</span>

            <span
              class="inline-flex items-center gap-1.5 font-medium"
              :class="inStock ? 'text-[#10B981] dark:text-[#34D399]' : 'text-[#EF4444] dark:text-[#F87171]'"
            >
              <span class="h-1.5 w-1.5 rounded-full" :class="inStock ? 'bg-[#10B981] dark:bg-[#34D399]' : 'bg-[#EF4444] dark:bg-[#F87171]'" />
              {{ inStock ? `${product.stock} in stock` : 'Out of stock' }}
            </span>
          </div>

          <!-- Price -->
          <div class="mt-5 flex items-baseline gap-2.5">
            <span class="text-[28px] font-bold leading-none tracking-[-0.02em] tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
              {{ formatPrice(product.price) }}
            </span>
            <span v-if="product.oldPrice" class="text-[15px] font-medium text-[#94A3B8] line-through tabular-nums dark:text-[#64748B]">
              {{ formatPrice(product.oldPrice) }}
            </span>
            <span v-if="discount" class="rounded-md bg-[#10B981]/10 px-2 py-0.5 text-xs font-semibold leading-none text-[#10B981] dark:bg-[#34D399]/10 dark:text-[#34D399]">
              −{{ discount }}%
            </span>
          </div>

          <!-- Short description -->
          <p class="mt-4 max-w-prose text-[14px] leading-[1.65] text-[#475569] dark:text-[#94A3B8]">
            {{ product.description }}
          </p>

          <!-- Divider -->
          <div class="my-6 border-t border-[#E5E7EB] dark:border-[#2E3548]" />

          <!-- Variants -->
          <div class="space-y-5">
            <VariantSelector v-if="product.colors?.length" label="Color" type="color" :options="product.colors" v-model="selectedColor" />
            <VariantSelector v-if="product.sizes?.length" label="Size" type="size" :options="product.sizes" v-model="selectedSize" />
          </div>

          <!-- Quantity + Add to cart — inline row -->
          <div class="mt-6 flex items-center gap-3">

            <!-- Quantity stepper -->
            <QuantityStepper v-model="quantity" :min="1" :max="product.stock || 99" />

            <!-- Add to cart (primary, inline) -->
            <button
              type="button"
              :disabled="!inStock"
              @click="addToCart"
              class="inline-flex h-10 flex-1 items-center justify-center  gap-2 rounded-lg bg-[#2563EB]
                     px-2 text-sm ont-semibold text-white
                     transition hover:bg-[#1D4ED8] active:scale-[0.98]
                     disabled:cursor-not-allowed disabled:opacity-50
                     dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
            >
              <ShoppingCart class="h-4 w-4" />
              Add
            </button>

            <!-- Wishlist -->
            <button
              type="button"
              :aria-label="isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'"
              @click="toggleWishlist"
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition active:scale-95"
              :class="isWishlisted
                ? 'border-[#EF4444] bg-[#EF4444]/5 text-[#EF4444] dark:border-[#F87171] dark:bg-[#F87171]/10 dark:text-[#F87171]'
                : 'border-[#E5E7EB] bg-white text-[#0F172A] hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]'"
            >
              <Heart class="h-4 w-4" :class="isWishlisted ? 'fill-current' : ''" />
            </button>

            <!-- Share -->
            <button
              type="button"
              aria-label="Share"
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border
                     border-[#E5E7EB] bg-white text-[#0F172A] transition
                     hover:border-[#94A3B8] active:scale-95
                     dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
            >
              <Share2 class="h-4 w-4" />
            </button>
          </div>

          <!-- Buy now — inline, ghost -->
          <button
            type="button"
            :disabled="!inStock"
            @click="buyNow"
            class="mt-2.5 inline-flex h-10 w-full items-center justify-center rounded-lg
                   border border-[#E5E7EB] bg-white px-5 text-sm font-semibold text-[#0F172A]
                   transition hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white active:scale-[0.98]
                   disabled:cursor-not-allowed disabled:opacity-50
                   dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7]
                   dark:hover:border-[#EDF1F7] dark:hover:bg-[#EDF1F7] dark:hover:text-[#0F172A]"
          >
            Buy now
          </button>

          <!-- ============ TRUST ROW ============ -->
          <div class="mt-6 grid grid-cols-3 gap-2 rounded-xl bg-[#F3F4F6] p-3 dark:bg-[#1B202E]">
            <div class="flex flex-col items-center gap-1 text-center">
              <Truck class="h-4 w-4 text-[#0F172A] dark:text-[#EDF1F7]" />
              <p class="text-[11px] font-semibold leading-tight text-[#0F172A] dark:text-[#EDF1F7]">
                Free shipping
              </p>
              <p class="text-[10px] text-[#94A3B8] dark:text-[#64748B]">
                Over ₦50k
              </p>
            </div>

            <div class="flex flex-col items-center gap-1 border-x border-[#E5E7EB] text-center dark:border-[#2E3548]">
              <RotateCcw class="h-4 w-4 text-[#0F172A] dark:text-[#EDF1F7]" />
              <p class="text-[11px] font-semibold leading-tight text-[#0F172A] dark:text-[#EDF1F7]">
                7-day returns
              </p>
              <p class="text-[10px] text-[#94A3B8] dark:text-[#64748B]">
                Easy & free
              </p>
            </div>

            <div class="flex flex-col items-center gap-1 text-center">
              <ShieldCheck class="h-4 w-4 text-[#0F172A] dark:text-[#EDF1F7]" />
              <p class="text-[11px] font-semibold leading-tight text-[#0F172A] dark:text-[#EDF1F7]">
                Secure checkout
              </p>
              <p class="text-[10px] text-[#94A3B8] dark:text-[#64748B]">
                SSL encrypted
              </p>
            </div>
          </div>

        </div>
      </div>

      <!-- ============ TABS ============ -->
      <section class="mt-16">

        <!-- Segmented tab control -->
        <div class="flex justify-center">
          <div class="inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-white p-1 dark:border-[#2E3548] dark:bg-[#121621]">
            <button
              v-for="tab in tabs"
              :key="tab.id"
              type="button"
              @click="activeTab = tab.id"
              class="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition"
              :class="activeTab === tab.id
                ? 'bg-[#0F172A] text-white dark:bg-[#EDF1F7] dark:text-[#0F172A]'
                : 'text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#EDF1F7]'"
            >
              {{ tab.label }}
              <span
                v-if="tab.count"
                class="rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums"
                :class="activeTab === tab.id
                  ? 'bg-white/20 text-white dark:bg-[#0F172A]/20 dark:text-[#0F172A]'
                  : 'bg-[#F3F4F6] text-[#64748B] dark:bg-[#1B202E] dark:text-[#94A3B8]'"
              >
                {{ tab.count }}
              </span>
            </button>
          </div>
        </div>

        <!-- Tab content -->
        <div class="mt-8">

          <!-- ===== DESCRIPTION ===== -->
          <div v-if="activeTab === 'description'" class="mx-auto max-w-4xl">
            <div class="grid gap-8 md:grid-cols-2">

              <!-- Left: description -->
              <div>
                <h3 class="text-base font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
                  About this product
                </h3>
                <p class="mt-3 text-[14px] leading-[1.7] text-[#475569] dark:text-[#94A3B8]">
                  {{ product.description }}
                </p>
                <p class="mt-3 text-[14px] leading-[1.7] text-[#475569] dark:text-[#94A3B8]">
                  Designed with the modern listener in mind — whether you're commuting, working from home, or hitting the gym, these earbuds deliver rich, balanced audio without compromise.
                </p>
              </div>

              <!-- Right: key features -->
              <div>
                <h3 class="text-base font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
                  Key features
                </h3>
                <ul class="mt-3 space-y-2.5">
                  <li
                    v-for="point in product.highlights"
                    :key="point"
                    class="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#475569] dark:text-[#94A3B8]"
                  >
                    <span class="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#10B981]/15">
                      <Check class="h-2.5 w-2.5 text-[#10B981] dark:text-[#34D399]" />
                    </span>
                    {{ point }}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- ===== SPECS ===== -->
          <div v-else-if="activeTab === 'specs'" class="mx-auto max-w-4xl">
            <div class="grid gap-3 sm:grid-cols-2">
              <div
                v-for="spec in product.specs"
                :key="spec.label"
                class="flex flex-col rounded-xl border border-[#E5E7EB] bg-white p-4 dark:border-[#2E3548] dark:bg-[#121621]"
              >
                <dt class="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B]">
                  {{ spec.label }}
                </dt>
                <dd class="mt-1 text-[15px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  {{ spec.value }}
                </dd>
              </div>
            </div>
          </div>

<!-- ===== REVIEWS ===== -->
<div v-else class="mx-auto max-w-5xl">

<!-- Summary row -->
<div class="grid gap-5 lg:grid-cols-[240px_1fr]">
  <div class="flex flex-col justify-center rounded-xl bg-[#0F172A] p-6 text-white dark:bg-[#1B202E]">
    <p class="text-[48px] font-semibold leading-none tracking-[-0.02em] tabular-nums">
      {{ product.rating }}
    </p>
    <div class="mt-2 flex gap-0.5">
      <Star v-for="i in 5" :key="i" class="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]" />
    </div>
    <p class="mt-2 text-[13px] leading-snug text-white/70">
      {{ product.reviews }} reviews
    </p>
  </div>

  <div class="rounded-xl border border-[#E5E7EB] bg-white p-6 dark:border-[#2E3548] dark:bg-[#121621]">
    <div class="space-y-2.5">
      <div v-for="(pct, i) in [78, 15, 4, 2, 1]" :key="i" class="flex items-center gap-3">
        <div class="flex w-8 items-center gap-1">
          <span class="text-[13px] font-medium tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">{{ 5 - i }}</span>
          <Star class="h-3 w-3 fill-[#FBBF24] text-[#FBBF24]" />
        </div>
        <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-[#F3F4F6] dark:bg-[#1B202E]">
          <div class="h-full rounded-full bg-[#FBBF24]" :style="{ width: pct + '%' }" />
        </div>
        <span class="w-9 text-right text-[13px] font-medium tabular-nums text-[#64748B] dark:text-[#94A3B8]">{{ pct }}%</span>
      </div>
    </div>
  </div>
</div>

<!-- Filter + action row -->
<div class="mt-6 flex flex-wrap items-center justify-between gap-3">
  <div class="flex flex-wrap items-center gap-2">
    <button
      v-for="f in ['All', 'With photos', 'Most recent', 'Highest rated']"
      :key="f"
      type="button"
      class="rounded-full px-3.5 py-1.5 text-[13px] font-medium transition"
      :class="f === 'All'
        ? 'bg-[#2563EB] text-white dark:bg-[#3B82F6]'
        : 'bg-[#F3F4F6] text-[#475569] hover:bg-[#E5E7EB] dark:bg-[#1B202E] dark:text-[#94A3B8] dark:hover:bg-[#2E3548]'"
    >
      {{ f }}
    </button>
  </div>

    <button
    type="button"
    @click="reviewModalOpen = true"
    class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-[13px] font-medium text-[#0F172A] transition hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#EDF1F7] dark:hover:bg-[#EDF1F7] dark:hover:text-[#0F172A]"
  >
    <PenLine class="h-3.5 w-3.5" />
    Write a review
  </button>
</div>



<!-- Individual reviews -->
<div class="mt-5 space-y-3">
  <article
    v-for="(review, i) in productReviews"
    :key="review.id"
    class="group relative rounded-xl border border-[#E5E7EB] bg-white p-5 transition-all duration-200
           hover:border-[#CBD5E1] hover:shadow-sm
           dark:border-[#2E3548] dark:bg-[#121621] dark:hover:border-[#475569]"
  >
    <!-- Top review badge -->
    <div
      v-if="i === 0 && review.verified && review.rating === 5"
      class="absolute -top-2 left-4 rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[10px] font-semibold text-white dark:bg-[#3B82F6]"
    >
      Top review
    </div>

    <!-- Header -->
    <div class="flex items-start justify-between gap-4">
      <div class="flex min-w-0 items-center gap-3">
        <div
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold text-white ring-2 ring-transparent transition group-hover:ring-[#E5E7EB] dark:group-hover:ring-[#2E3548]"
          :style="{ backgroundColor: review.color }"
        >
          {{ review.initials }}
        </div>

        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <p class="text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              {{ review.name }}
            </p>
            <span
              v-if="review.verified"
              class="inline-flex items-center gap-0.5 rounded-full bg-[#10B981]/10 px-1.5 py-[1px] text-[10px] font-medium text-[#10B981] dark:bg-[#34D399]/10 dark:text-[#34D399]"
            >
              <Check class="h-2.5 w-2.5" stroke-width="3" />
              Verified
            </span>
          </div>
          <p class="text-[12px] text-[#94A3B8] dark:text-[#64748B]" :title="review.fullDate">
            {{ review.date }}
          </p>
        </div>
      </div>

      <!-- Stars -->
      <div class="flex shrink-0 items-center gap-1.5">
        <div class="flex gap-0.5">
          <Star
            v-for="n in 5"
            :key="n"
            class="h-3.5 w-3.5"
            :class="n <= review.rating
              ? 'fill-[#FBBF24] text-[#FBBF24]'
              : 'fill-[#E5E7EB] text-[#E5E7EB] dark:fill-[#2E3548] dark:text-[#2E3548]'"
          />
        </div>
        <span class="text-[12px] font-medium tabular-nums text-[#64748B] dark:text-[#94A3B8]">
          {{ review.rating }}.0
        </span>
      </div>
    </div>

    <!-- Body -->
    <div class="mt-3.5">
      <h4 class="text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
        {{ review.title }}
      </h4>
      <p
        class="mt-1 text-[14px] leading-relaxed text-[#475569] dark:text-[#94A3B8]"
        :class="expanded[review.id] ? '' : 'line-clamp-3'"
      >
        {{ review.body }}
      </p>
      <button
        v-if="review.body.length > 180"
        type="button"
        @click="expanded[review.id] = !expanded[review.id]"
        class="mt-1.5 text-[13px] font-medium text-[#2563EB] transition hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#3B82F6]"
      >
        {{ expanded[review.id] ? 'Show less' : 'Read more' }}
      </button>
    </div>

    <!-- Actions -->
    <div class="mt-4 flex items-center gap-1">
      <button
        type="button"
        @click="toggleHelpful(review)"
        class="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[12px] font-medium transition"
        :class="helpful[review.id]
          ? 'bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]'
          : 'text-[#64748B] hover:bg-[#F3F4F6] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]'"
      >
        <ThumbsUp class="h-3.5 w-3.5" :class="helpful[review.id] ? 'fill-current' : ''" />
        Helpful ({{ review.helpful + (helpful[review.id] ? 1 : 0) }})
      </button>

      <button
        type="button"
        @click="reportReview(review.id)"
        class="rounded-md px-2 py-1 text-[12px] font-medium text-[#94A3B8] transition hover:bg-[#F3F4F6] hover:text-[#EF4444] dark:text-[#64748B] dark:hover:bg-[#1B202E] dark:hover:text-[#F87171]"
      >
        Report
      </button>
    </div>
  </article>
</div>

<!-- Load more -->
<div class="mt-6 flex justify-center">
  <button
    type="button"
    class="inline-flex h-9 items-center rounded-lg border border-[#E5E7EB] bg-white px-5 text-[13px] font-medium text-[#0F172A] transition
           hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white
           dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7]
           dark:hover:border-[#EDF1F7] dark:hover:bg-[#EDF1F7] dark:hover:text-[#0F172A]"
  >
    Load more reviews
  </button>
</div>

<ReviewForm
  v-model="reviewModalOpen"
  :product-id="product.id"
  @review-added="handleReviewAdded"
/>

</div>

        </div>
      </section>

      <!-- ============ RELATED ============ -->
      <section class="mt-16">
        <UiSectionHeader
          title="You may also like"
          subtitle="Customers who viewed this also bought"
          view-all-to="/shop"
        />

        <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-5">
          <ProductCard
            v-for="p in relatedProducts"
            :key="p.id"
            :product="p"
            :is-wishlisted="isRelatedWishlisted(p)"
            @add-to-cart="onAddToCart"
            @toggle-wishlist="onToggleWishlist"
          />
        </div>
      </section>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  Star, Heart, ShoppingCart, Truck, ShieldCheck, RotateCcw,
  ChevronRight, Check, Share2, ThumbsUp
} from 'lucide-vue-next'
import { useReviewsStore } from '@/stores/reviews'

const reviewsStore = useReviewsStore()
const reviewModalOpen = ref(false)

const handleReviewAdded = () => {
  reviewModalOpen.value = false
}

const seedReviews = ref([
  {
    id: 1,
    name: 'Sarah Mitchell',
    initials: 'SM',
    color: '#3B82F6',
    date: '2 weeks ago',
    rating: 5,
    verified: true,
    title: 'Best earbuds I\'ve owned',
    body: 'The noise cancellation is genuinely impressive — I use these on my daily commute and can\'t hear the train at all. Battery life is as advertised, and the case is small enough to fit in my pocket. Would buy again.',
    helpful: 24
  }
])

const productReviews = computed(() => {
  const stored = reviewsStore.byProduct(product.value.id)
  // Combine with seed reviews (if any)
  return [...stored, ...seedReviews.value]
})

const product = ref({
  id: 1,
  name: 'Wireless Bluetooth Earbuds',
  brand: 'SoundCore',
  price: 42500,
  oldPrice: 55000,
  rating: 4.8,
  reviews: 120,
  stock: 14,
  description: 'Premium wireless earbuds engineered for all-day comfort and studio-quality sound. Active noise cancellation silences the world around you, while a 30-hour battery keeps your music going — whether you\'re commuting, working, or working out.',
  highlights: [
    'Active noise cancellation with transparency mode',
    '30-hour battery life with charging case',
    'IPX5 water resistance for workouts and rain',
    'Bluetooth 5.3 with multipoint pairing',
    'Touch controls + built-in voice assistant'
  ],
  specs: [
    { label: 'Driver size',      value: '11mm dynamic' },
    { label: 'Battery life',     value: '8h + 22h case' },
    { label: 'Charging',         value: 'USB-C + Wireless' },
    { label: 'Bluetooth',        value: '5.3' },
    { label: 'Water resistance', value: 'IPX5' },
    { label: 'Weight',           value: '4.8g per earbud' },
    { label: 'Codecs',           value: 'SBC, AAC, LDAC' },
    { label: 'Microphone',       value: '4-mic array + ENC' }
  ],
  images: [
    '/images/products/earbuds.jpg',
    '/images/products/earbuds.jpg',
    '/images/products/earbuds.jpg',
    '/images/products/earbuds-4.jpg'
  ],
  colors: [
    { value: 'black', label: 'Midnight Black', color: '#0F172A' },
    { value: 'white', label: 'Pearl White',    color: '#F8FAFC' },
    { value: 'blue',  label: 'Navy Blue',      color: '#1E3A8A' }
  ],
  sizes: []
})

const cart = useCartStore()

const addToCart = () => {
  cart.add({
    id: product.value.id,
    name: product.value.name,
    price: product.value.price,
    image: product.value.images[0],
    color: selectedColor.value,
    size: selectedSize.value
  }, quantity.value)
}



const expanded = reactive({})
const helpful = reactive({})

const toggleHelpful = (review) => {
  helpful[review.id] = !helpful[review.id]
}

const reportReview = (id) => {
  if (confirm('Report this review as inappropriate?')) {
    console.log('reported', id)
  }
}

const reviews = ref([
  {
    id: 1,
    name: 'Sarah Mitchell',
    initials: 'SM',
    color: '#3B82F6',
    date: '2 weeks ago',
    rating: 5,
    verified: true,
    title: 'Best earbuds I\'ve owned',
    body: 'The noise cancellation is genuinely impressive — I use these on my daily commute and can\'t hear the train at all. Battery life is as advertised, and the case is small enough to fit in my pocket. Would buy again.',
    helpful: 24
  },
  {
    id: 2,
    name: 'James Okafor',
    initials: 'JO',
    color: '#10B981',
    date: '1 month ago',
    rating: 4,
    verified: true,
    title: 'Great sound, slightly tight fit',
    body: 'Audio quality is excellent for the price — rich bass, clear highs. The default ear tips were a bit small for me so I switched to the larger ones in the box, now they fit perfectly. Wish the case had wireless charging at this price point.',
    helpful: 12
  },
  {
    id: 3,
    name: 'Amina Bello',
    initials: 'AB',
    color: '#F59E0B',
    date: '1 month ago',
    rating: 5,
    verified: true,
    title: 'Perfect for workouts',
    body: 'Sweat-proof, secure fit, and they don\'t move even during intense runs. The touch controls are responsive. Paired instantly with both my phone and laptop. Highly recommend for anyone who exercises with earbuds.',
    helpful: 8
  },
  {
    id: 4,
    name: 'David Chen',
    initials: 'DC',
    color: '#8B5CF6',
    date: '2 months ago',
    rating: 4,
    verified: false,
    title: 'Solid but not perfect',
    body: 'Overall very good earbuds. Sound is balanced, ANC works well in most environments. Only issue is the touch controls can be a bit finicky when adjusting them in your ear. Otherwise great value.',
    helpful: 5
  }
])

const quantity = ref(1)
const selectedColor = ref('black')
const selectedSize = ref(null)
const activeTab = ref('description')

const discount = computed(() =>
  product.value.oldPrice ? discountPct(product.value.price, product.value.oldPrice) : 0
)
const totalPrice = computed(() => product.value.price * quantity.value)
const inStock = computed(() => product.value.stock > 0)

const buyNow = () => { addToCart(); navigateTo('/checkout') }
const wishlist = useWishlistStore()

const isWishlisted = computed(() => wishlist.has(product.value.id))

const toggleWishlist = () => {
  wishlist.toggle({
    id:       product.value.id,
    name:     product.value.name,
    price:    product.value.price,
    oldPrice: product.value.oldPrice,
    rating:   product.value.rating,
    reviews:  product.value.reviews,
    image:    product.value.images[0],
    badge:    product.value.badge
  })
}

const tabs = [
  { id: 'description', label: 'Description' },
  { id: 'specs',       label: 'Specifications' },
  { id: 'reviews',     label: 'Reviews', count: 120 }
]

const relatedProducts = ref([
  { id: 2, name: 'Smart Watch Series 8',  price: 65000,  oldPrice: 80000,  rating: 4.7, reviews: 89,  image: '/images/products/watch.jpg',    badge: 'Popular' },
  { id: 3, name: 'Laptop Backpack',       price: 35000,  oldPrice: 45000,  rating: 4.6, reviews: 64,  image: '/images/products/backpack.jpg', badge: '' },
  { id: 4, name: 'Premium Running Shoes', price: 48000,  oldPrice: 60000,  rating: 4.9, reviews: 156, image: '/images/products/shoes.jpg',    badge: 'Hot' },
  { id: 5, name: 'Digital Camera',        price: 185000, oldPrice: 220000, rating: 4.8, reviews: 45,  image: '/images/products/camera.jpg',   badge: '' }
])

const onAddToCart = (p) => console.log('related add', p.id)
const onToggleWishlist = (p) => console.log('related wishlist', p.id)
const isRelatedWishlisted = () => false
</script>