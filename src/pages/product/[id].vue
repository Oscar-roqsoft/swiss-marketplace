<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-8 sm:px-6 lg:px-10 lg:py-10 dark:bg-[#080B14]">
    <div class="mx-auto max-w-[1600px]">

      <!-- Loading skeleton -->
      <div v-if="loading && !product" class="animate-pulse">
        <div class="mb-8 h-4 w-64 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
        <div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-12">
          <div class="aspect-square rounded-3xl bg-[#E5E7EB] dark:bg-[#1B202E]" />
          <div class="space-y-4">
            <div class="h-3 w-24 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
            <div class="h-8 w-3/4 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
            <div class="h-4 w-40 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
            <div class="h-10 w-40 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
            <div class="h-20 w-full rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
            <div class="h-11 w-full rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
          </div>
        </div>
      </div>

      <!-- Not found -->
      <div v-else-if="!product && !loading" class="flex flex-col items-center justify-center py-32 text-center">
        <div class="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#F3F4F6] dark:bg-[#1B202E]">
          <Package class="h-9 w-9 text-[#94A3B8] dark:text-[#64748B]" />
        </div>
        <h1 class="text-[20px] font-bold text-[#0F172A] dark:text-[#EDF1F7]">Product not found</h1>
        <p class="mt-1 text-[14px] text-[#64748B] dark:text-[#94A3B8]">This product may have been removed or is no longer available.</p>
        <NuxtLink
          to="/shop"
          class="mt-6 inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
        >
          Browse products
        </NuxtLink>
      </div>

      <!-- Product content -->
      <div v-else-if="product">

        <!-- BREADCRUMB -->
        <nav class="mb-8 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
          <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
          <ChevronRight class="h-3.5 w-3.5" />
          <NuxtLink to="/shop" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Shop</NuxtLink>
          <ChevronRight class="h-3.5 w-3.5" />
          <span class="truncate text-[#0F172A] dark:text-[#EDF1F7]">{{ product.name }}</span>
        </nav>

        <!-- MAIN GRID -->
        <div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-12">

          <!-- Gallery -->
          <div class="min-w-0">
            <ProductGallery
              :images="product.images?.length ? product.images : [product.image]"
              :alt="product.name"
              :discount="discount"
            />
          </div>

          <!-- Details -->
          <div class="min-w-0">

            <!-- Brand -->
            <p v-if="product.brand" class="text-xs font-semibold uppercase tracking-[0.08em] text-[#64748B] dark:text-[#94A3B8]">
              {{ product.brand }}
            </p>

            <!-- Title -->
            <h1 class="mt-2.5 text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0F172A] sm:text-[30px] lg:text-[34px] dark:text-[#EDF1F7]">
              {{ product.name }}
            </h1>

            <!-- Rating + stock -->
            <div class="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
              <div class="flex items-center gap-1">
                <Star class="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]" />
                <span class="font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">{{ product.rating.toFixed(1) }}</span>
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

            <!-- Description -->
            <p class="mt-4 max-w-prose text-[14px] leading-[1.65] text-[#475569] dark:text-[#94A3B8]">
              {{ product.description }}
            </p>

            <!-- Divider -->
            <div class="my-6 border-t border-[#E5E7EB] dark:border-[#2E3548]" />

            <!-- Variants -->
            <div v-if="product.colors?.length || product.sizes?.length" class="space-y-5">
              <VariantSelector v-if="product.colors?.length" label="Color" type="color" :options="product.colors" v-model="selectedColor" />
              <VariantSelector v-if="product.sizes?.length" label="Size" type="size" :options="product.sizes" v-model="selectedSize" />
            </div>

            <!-- Quantity + Add to cart -->
            <div class="mt-6 flex items-center gap-3">
              <QuantityStepper v-model="quantity" :min="1" :max="product.stock || 99" />

              <button
                type="button"
                :disabled="!inStock || addingToCart"
                @click="addToCart"
                class="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-2 text-sm font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
              >
                <ShoppingCart class="h-4 w-4" />
                {{ addingToCart ? 'Adding…' : 'Add' }}
              </button>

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

              <button
                type="button"
                aria-label="Share"
                @click="share"
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#0F172A] transition hover:border-[#94A3B8] active:scale-95 dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
              >
                <Share2 class="h-4 w-4" />
              </button>
            </div>

            <!-- Buy now -->
            <button
              type="button"
              :disabled="!inStock"
              @click="buyNow"
              class="mt-2.5 inline-flex h-10 w-full items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-5 text-sm font-semibold text-[#0F172A] transition hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#EDF1F7] dark:hover:bg-[#EDF1F7] dark:hover:text-[#0F172A]"
            >
              Buy now
            </button>

            <!-- Trust row -->
            <div class="mt-6 grid grid-cols-3 gap-2 rounded-xl bg-[#F3F4F6] p-3 dark:bg-[#1B202E]">
              <div class="flex flex-col items-center gap-1 text-center">
                <Truck class="h-4 w-4 text-[#0F172A] dark:text-[#EDF1F7]" />
                <p class="text-[11px] font-semibold leading-tight text-[#0F172A] dark:text-[#EDF1F7]">Free shipping</p>
                <p class="text-[10px] text-[#94A3B8] dark:text-[#64748B]">Over ₦50k</p>
              </div>

              <div class="flex flex-col items-center gap-1 border-x border-[#E5E7EB] text-center dark:border-[#2E3548]">
                <RotateCcw class="h-4 w-4 text-[#0F172A] dark:text-[#EDF1F7]" />
                <p class="text-[11px] font-semibold leading-tight text-[#0F172A] dark:text-[#EDF1F7]">7-day returns</p>
                <p class="text-[10px] text-[#94A3B8] dark:text-[#64748B]">Easy & free</p>
              </div>

              <div class="flex flex-col items-center gap-1 text-center">
                <ShieldCheck class="h-4 w-4 text-[#0F172A] dark:text-[#EDF1F7]" />
                <p class="text-[11px] font-semibold leading-tight text-[#0F172A] dark:text-[#EDF1F7]">Secure checkout</p>
                <p class="text-[10px] text-[#94A3B8] dark:text-[#64748B]">SSL encrypted</p>
              </div>
            </div>

          </div>
        </div>

        <!-- ============ TABS ============ -->
        <section class="mt-16">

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

          <div class="mt-8">

            <!-- Description -->
            <div v-if="activeTab === 'description'" class="mx-auto max-w-3xl">
              <h3 class="text-base font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
                About this product
              </h3>
              <p class="mt-3 text-[14px] leading-[1.7] text-[#475569] dark:text-[#94A3B8]">
                {{ product.description }}
              </p>
            </div>

            <!-- Specs -->
            <div v-else-if="activeTab === 'specs'" class="mx-auto max-w-4xl">
              <div class="rounded-xl border border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]">
                <dl class="divide-y divide-[#F3F4F6] dark:divide-[#1B202E]">
                  <div class="grid grid-cols-[1fr_2fr] gap-4 py-3">
                    <dt class="text-[13px] font-medium text-[#64748B] dark:text-[#94A3B8]">SKU</dt>
                    <dd class="text-[13px] font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">{{ product.sku }}</dd>
                  </div>
                  <div class="grid grid-cols-[1fr_2fr] gap-4 py-3">
                    <dt class="text-[13px] font-medium text-[#64748B] dark:text-[#94A3B8]">Brand</dt>
                    <dd class="text-[13px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">{{ product.brand || '—' }}</dd>
                  </div>
                  <div class="grid grid-cols-[1fr_2fr] gap-4 py-3">
                    <dt class="text-[13px] font-medium text-[#64748B] dark:text-[#94A3B8]">Category</dt>
                    <dd class="text-[13px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                      {{ product.category?.name || '—' }}
                    </dd>
                  </div>
                  <div class="grid grid-cols-[1fr_2fr] gap-4 py-3">
                    <dt class="text-[13px] font-medium text-[#64748B] dark:text-[#94A3B8]">Stock</dt>
                    <dd class="text-[13px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">{{ product.stock }} units</dd>
                  </div>
                </dl>
              </div>
            </div>

            <!-- Reviews -->
            <div v-else class="mx-auto max-w-5xl">

              <!-- Summary -->
              <div class="grid gap-5 lg:grid-cols-[240px_1fr]">
                <div class="flex flex-col justify-center rounded-xl bg-[#0F172A] p-6 text-white dark:bg-[#1B202E]">
                  <p class="text-[48px] font-semibold leading-none tracking-[-0.02em] tabular-nums">
                    {{ (product.rating || 0).toFixed(1) }}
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
                    <div
                      v-for="rating in [5, 4, 3, 2, 1]"
                      :key="rating"
                      class="flex items-center gap-3"
                    >
                      <div class="flex w-8 items-center gap-1">
                        <span class="text-[13px] font-medium tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">{{ rating }}</span>
                        <Star class="h-3 w-3 fill-[#FBBF24] text-[#FBBF24]" />
                      </div>
                      <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-[#F3F4F6] dark:bg-[#1B202E]">
                        <div
                          class="h-full rounded-full bg-[#FBBF24]"
                          :style="{ width: distributionPercent(rating) + '%' }"
                        />
                      </div>
                      <span class="w-9 text-right text-[13px] font-medium tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                        {{ distributionPercent(rating) }}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Write review + sort -->
              <div class="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div class="flex flex-wrap items-center gap-2">
                  <button
                    v-for="s in ['recent', 'helpful', 'rating-high', 'rating-low']"
                    :key="s"
                    type="button"
                    @click="setSort(s)"
                    class="rounded-full px-3.5 py-1.5 text-[13px] font-medium capitalize transition"
                    :class="reviewSort === s
                      ? 'bg-[#2563EB] text-white dark:bg-[#3B82F6]'
                      : 'bg-[#F3F4F6] text-[#475569] hover:bg-[#E5E7EB] dark:bg-[#1B202E] dark:text-[#94A3B8] dark:hover:bg-[#2E3548]'"
                  >
                    {{ sortLabel(s) }}
                  </button>
                </div>

                <button
                  type="button"
                  @click="openReviewModal"
                  class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-[13px] font-medium text-[#0F172A] transition hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#EDF1F7] dark:hover:bg-[#EDF1F7] dark:hover:text-[#0F172A]"
                >
                  <PenLine class="h-3.5 w-3.5" />
                  Write a review
                </button>
              </div>

              <!-- Loading -->
              <div v-if="reviewsLoading" class="mt-5 space-y-3">
                <div
                  v-for="i in 3"
                  :key="i"
                  class="animate-pulse rounded-xl border border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]"
                >
                  <div class="flex items-center gap-3">
                    <div class="h-9 w-9 rounded-full bg-[#E5E7EB] dark:bg-[#1B202E]" />
                    <div class="space-y-1.5">
                      <div class="h-3 w-32 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
                      <div class="h-2.5 w-24 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
                    </div>
                  </div>
                  <div class="mt-3 h-3 w-3/4 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
                  <div class="mt-2 h-3 w-full rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
                </div>
              </div>

              <!-- No reviews -->
              <div
                v-else-if="productReviews.length === 0"
                class="mt-5 rounded-xl border border-dashed border-[#E5E7EB] bg-white py-12 text-center dark:border-[#2E3548] dark:bg-[#121621]"
              >
                <p class="text-[14px] font-medium text-[#0F172A] dark:text-[#EDF1F7]">No reviews yet</p>
                <p class="mt-1 text-[13px] text-[#64748B] dark:text-[#94A3B8]">Be the first to review this product</p>
              </div>

              <!-- Review list -->
              <div v-else class="mt-5 space-y-3">
                <article
                  v-for="(review, i) in productReviews"
                  :key="review.id"
                  class="group relative rounded-xl border border-[#E5E7EB] bg-white p-5 transition-all duration-200 hover:border-[#CBD5E1] hover:shadow-sm dark:border-[#2E3548] dark:bg-[#121621] dark:hover:border-[#475569]"
                >
                  <div
                    v-if="i === 0 && review.verified && review.rating === 5"
                    class="absolute -top-2 left-4 rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[10px] font-semibold text-white dark:bg-[#3B82F6]"
                  >
                    Top review
                  </div>

                  <div class="flex items-start justify-between gap-4">
                    <div class="flex min-w-0 items-center gap-3">
                      <div
                        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold text-white ring-2 ring-transparent transition group-hover:ring-[#E5E7EB] dark:group-hover:ring-[#2E3548]"
                        :style="{ backgroundColor: review.color || '#3B82F6' }"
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
                        <p class="text-[12px] text-[#94A3B8] dark:text-[#64748B]">
                          {{ formatRelative(review.date) }}
                        </p>
                      </div>
                    </div>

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
                      class="mt-1.5 text-[13px] font-medium text-[#2563EB] transition hover:text-[#1D4ED8] dark:text-[#60A5FA]"
                    >
                      {{ expanded[review.id] ? 'Show less' : 'Read more' }}
                    </button>
                  </div>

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
                  </div>
                </article>
              </div>

            </div>
          </div>
        </section>

        <!-- ============ RELATED ============ -->
        <section v-if="relatedProducts.length > 0" class="mt-16">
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

    <!-- Review modal -->
    <ReviewForm
      v-if="product"
      v-model="reviewModalOpen"
      :product-id="product.id"
      :product-name="product.name"
      @submitted="handleReviewSubmitted"
    />
  </div>
</template>

<script setup>
import { ref, computed, reactive, watch, onMounted } from 'vue'
import {
  Star, Heart, ShoppingCart, Truck, ShieldCheck, RotateCcw,
  ChevronRight, Check, Share2, ThumbsUp, PenLine, Package,
} from 'lucide-vue-next'

// ─── Explicit imports ──────────────────────────────────
import { useRoute } from 'vue-router'
import { useProductsStore } from '@/stores/products'
import { useProductsActions } from '@/composables/actions/products'
import { useCartActions } from '~/composables/actions/cart'
import { useWishlistStore } from '@/stores/wishlist'
import { useWishlistActions } from '@/composables/actions/wishlist'
import { useReviewsStore } from '@/stores/reviews'
import { useReviewsActions } from '@/composables/actions/reviews'
import { useAuthStore } from '@/stores/auth'
import { useNotify } from '@/composables/useNotify'
import {useCurrency} from '@/composables/utils/useCurrency'

// ─── Store & action refs ───────────────────────────────
const route = useRoute()
const auth = useAuthStore()
const notify = useNotify()

const products = useProductsStore()
const productsActions = useProductsActions()
const cartActions = useCartActions()
const wishlist = useWishlistStore()
const wishlistActions = useWishlistActions()
const reviewsStore = useReviewsStore()
const reviewsActions = useReviewsActions()

// ─── Computed from store ───────────────────────────────
const product = computed(() => products.current)
const relatedProducts = computed(() => products.related)
const loading = computed(() => products.loading)
const reviewsLoading = computed(() => reviewsStore.loading)
const productReviews = computed(() => reviewsStore.reviews)

// ─── Local state ───────────────────────────────────────
const quantity = ref(1)
const selectedColor = ref(null)
const selectedSize = ref(null)
const activeTab = ref('description')
const addingToCart = ref(false)
const reviewModalOpen = ref(false)
const reviewSort = ref('recent')
const expanded = reactive({})
const helpful = reactive({})

// ─── Computed helpers ──────────────────────────────────
const discount = computed(() =>
  product.value?.oldPrice
    ? discountPct(product.value.price, product.value.oldPrice)
    : 0
)
const inStock = computed(() => (product.value?.stock || 0) > 0)
const isWishlisted = computed(() => product.value ? wishlist.has(product.value.id) : false)

const tabs = computed(() => [
  { id: 'description', label: 'Description' },
  { id: 'specs',       label: 'Specifications' },
  { id: 'reviews',     label: 'Reviews', count: product.value?.reviews || 0 },
])

// ─── Review distribution ───────────────────────────────
const distributionPercent = (rating) => {
  const dist = reviewsStore.distribution || {}
  const total = Object.values(dist).reduce((s, n) => s + n, 0)
  if (!total) return 0
  return Math.round(((dist[rating] || 0) / total) * 100)
}

const sortLabel = (s) => {
  return { recent: 'Most recent', helpful: 'Helpful', 'rating-high': 'Highest rated', 'rating-low': 'Lowest rated' }[s] || s
}

// ─── Helpers ───────────────────────────────────────────
const formatRelative = (iso) => {
  const diff = Date.now() - new Date(iso).getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`
  return `${Math.floor(days / 30)} months ago`
}

const formatPrice = (amount) => {
  // Uses currency composable if available, else fallback
  try {
    return useCurrency().formatPrice(amount)
  } catch {
    return `₦${amount.toLocaleString()}`
  }
}

const resetSelectors = () => {
  if (product.value?.colors?.length) {
    selectedColor.value = product.value.colors[0].value
  } else {
    selectedColor.value = null
  }
  if (product.value?.sizes?.length) {
    selectedSize.value = product.value.sizes[0].value
  } else {
    selectedSize.value = null
  }
}

// ─── Load product + related + reviews (optimized) ──────
const loadProduct = async (id, opts) => {
  // 1. getOrFetchProduct — uses store cache first, fetches only if missing
  await productsActions.getOrFetchProduct(id, opts)

  if (!product.value) return

  resetSelectors()

  // 2. Related products — cache-aware (per-product)
  //    Don't refetch if we already have related for this product and it's fresh
  if (opts?.force || products.relatedId !== id) {
    productsActions.fetchRelated(id, 5, { force: opts?.force })
  }

  // 3. Reviews — cache-aware (per-product, we can check distribution presence)
  //    Skip if we already fetched reviews for this product recently
  if (opts?.force || reviewsStore.loading === false) {
    reviewsActions.fetchForProduct(id, reviewSort.value)
  }
}

// ─── Lifecycle: fetch product + related + reviews ──────
onMounted(async () => {
  const id = String(route.params.id)
  if (!id) return

  await loadProduct(id)

  // Hydrate wishlist only once per session if logged in
  if (auth.token && wishlist.productIds.length === 0) {
    wishlistActions.fetchWishlist().catch(() => {})
  }
})

// Watch product id changes (navigating between product pages)
watch(
  () => route.params.id,
  async (newId) => {
    if (!newId) return
    const id = String(newId)

    // ✅ Skip if this product is already `current` (returning to same product)
    if (products.currentId === id && products.current) {
      return
    }

    // ✅ Skip if product is in `items` and fresh — `getOrFetchProduct` handles this
    //    But we still want to switch `current` to the new product
    await loadProduct(id)
  }
)

// ─── Handlers ──────────────────────────────────────────
const addToCart = async () => {
  if (!product.value || !inStock.value) return
  addingToCart.value = true

  try {
    await cartActions.add(
      {
        id: product.value.id,
        name: product.value.name,
        price: product.value.price,
        image: product.value.image,
        color: selectedColor.value,
        size: selectedSize.value,
      },
      quantity.value
    )
  } finally {
    addingToCart.value = false
  }
}

const buyNow = async () => {
  await addToCart()
  await navigateTo('/checkout')
}

const toggleWishlist = async () => {
  if (!product.value) return
  await wishlistActions.toggle(product.value)
}

const share = async () => {
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({
        title: product.value?.name,
        text: product.value?.description,
        url: window.location.href,
      })
    } catch { /* cancelled */ }
  } else {
    await navigator.clipboard.writeText(window.location.href)
    notify.success('Link copied')
  }
}

const openReviewModal = () => {
  if (!auth.isAuthenticated) {
    notify.error('Please sign in to write a review')
    navigateTo('/login')
    return
  }
  reviewModalOpen.value = true
}

const handleReviewSubmitted = async () => {
  reviewModalOpen.value = false
  if (product.value) {
    await reviewsActions.fetchForProduct(product.value.id, reviewSort.value)
  }
}

const setSort = async (sort) => {
  reviewSort.value = sort
  if (product.value) {
    await reviewsActions.fetchForProduct(product.value.id, sort)
  }
}

const toggleHelpful = async (review) => {
  if (!auth.isAuthenticated) {
    notify.error('Please sign in to mark helpful')
    return
  }
  if (helpful[review.id]) return // already marked

  helpful[review.id] = true
  await reviewsActions.markHelpful(review.id)
}

// Related products handlers
const onAddToCart = async (p) => {
  await cartActions.add(p, 1)
}
const onToggleWishlist = async (p) => {
  await wishlistActions.toggle(p)
}
const isRelatedWishlisted = (p) => wishlist.has(p.id)
</script>