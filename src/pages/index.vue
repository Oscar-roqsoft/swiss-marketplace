<script setup>
import { computed, onMounted } from 'vue'
import {
  Truck, ShieldCheck, RefreshCw, Headphones, ArrowRight,
  Laptop, Shirt, House, Sparkles, Dumbbell, Gamepad2, Car, BookOpen,
} from 'lucide-vue-next'

// ─── Explicit imports ──────────────────────────────────
import { useProductsStore } from '@/stores/products'
import { useProductsActions } from '@/composables/actions/products'
import { useCategoriesStore } from '@/stores/categories'
import { useCategoriesActions } from '@/composables/actions/categories'
import { useCartActions } from '~/composables/actions/cart'
import { useWishlistStore } from '@/stores/wishlist'
import { useWishlistActions } from '@/composables/actions/wishlist'
import { useAuthStore } from '@/stores/auth'

// ─── Stores & actions ──────────────────────────────────
const products = useProductsStore()
const productsActions = useProductsActions()
const categoriesStore = useCategoriesStore()
const categoriesActions = useCategoriesActions()
const cartActions = useCartActions()
const wishlist = useWishlistStore()
const wishlistActions = useWishlistActions()
const auth = useAuthStore()

// ─── Benefits (static) ─────────────────────────────────
const benefits = [
  { title: 'Free Shipping',    description: 'On orders over ₦50,000',  icon: Truck },
  { title: 'Secure Payments',  description: '100% protected checkout', icon: ShieldCheck },
  { title: 'Easy Returns',     description: '7-day return policy',      icon: RefreshCw },
  { title: '24/7 Support',     description: 'Always here to help',      icon: Headphones },
]

// ─── Icon map ──────────────────────────────────────────
const iconMap = {
  laptop: Laptop, electronics: Laptop,
  shirt: Shirt, fashion: Shirt,
  house: House, 'home-living': House, home: House,
  sparkles: Sparkles, beauty: Sparkles,
  dumbbell: Dumbbell, sports: Dumbbell,
  gamepad: Gamepad2, toys: Gamepad2,
  car: Car, automotive: Car,
  book: BookOpen, books: BookOpen,
}
const getIcon = (name) => iconMap[name?.toLowerCase()] || Laptop

// ─── Categories (cached) ───────────────────────────────
const categories = computed(() =>
  categoriesStore.categories.slice(0, 8).map((c) => ({
    ...c,
    icon: getIcon(c.icon),
  }))
)
const categoriesLoading = computed(() => categoriesStore.loading)

// ─── Best sellers (cached) ─────────────────────────────
const bestSellers = computed(() =>
  products.items.filter((p) => p.isBestSeller).slice(0, 5)
)
const bestSellersLoading = computed(() => products.loading)

// ─── Hydrate on mount ──────────────────────────────────
onMounted(async () => {
  // Fetch categories (will skip if cached + fresh)
  await Promise.all([
    categoriesActions.fetchCategories(),
    productsActions.fetchProducts({ isBestSeller: true, limit: 5, sort: 'rating' }),
  ])

  // Hydrate wishlist if logged in
  if (auth.token) {
    await wishlistActions.fetchWishlist().catch(() => {})
  }
})

// ─── Handlers ──────────────────────────────────────────
const onAddToCart = async (product) => {
  await cartActions.add(product, 1)
}

const onToggleWishlist = async (product) => {
  await wishlistActions.toggle(product)
}

const isWishlisted = (product) => wishlist.has(product.id)
</script>

<template>
  <div class="bg-[#F7F8FA] dark:bg-[#080B14]">

    <!-- ============ HERO ============ -->
    <section class="px-4 pt-5 sm:px-6 lg:px-8 lg:pt-7">
      <div
        class="relative mx-auto flex max-w-[1600px] overflow-hidden rounded-2xl
               bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB]
               shadow-2xl shadow-[#2563EB]/20
               dark:from-[#0A1120] dark:via-[#0F2A5C] dark:to-[#1D4ED8]"
      >
        <div aria-hidden="true" class="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#60A5FA]/30 blur-3xl" />
        <div aria-hidden="true" class="pointer-events-none absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-[#3B82F6]/25 blur-3xl" />

        <div class="relative z-10 flex w-full flex-col justify-center px-6 py-12 sm:px-10 lg:w-1/2 lg:px-14 lg:py-20">
          <span class="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-blue-100 backdrop-blur-sm">
            <span class="relative flex h-1.5 w-1.5">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#60A5FA] opacity-75"></span>
              <span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#60A5FA]"></span>
            </span>
            Welcome to e.mox
          </span>

          <h1 class="max-w-xl text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
            Discover. Shop.
            <span class="bg-gradient-to-r from-[#93C5FD] to-[#DBEAFE] bg-clip-text text-transparent">Enjoy.</span>
          </h1>

          <p class="mt-5 max-w-md text-sm leading-relaxed text-blue-100/90 sm:text-base lg:text-lg">
            Find amazing products from electronics and fashion to everyday essentials.
            Everything you need, all in one place.
          </p>

          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink to="/shop" class="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#1E3A8A] shadow-lg shadow-black/10 transition hover:bg-[#EFF6FF] hover:shadow-xl active:scale-[0.98]">
              Shop Now
              <ArrowRight class="h-4 w-4 transition group-hover:translate-x-0.5" />
            </NuxtLink>
            <NuxtLink to="/category" class="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/60 hover:bg-white/10 active:scale-[0.98]">
              Explore Categories
            </NuxtLink>
          </div>

          <div class="mt-10 flex items-center gap-3">
            <div class="flex -space-x-2.5">
              <div class="h-9 w-9 rounded-full border-2 border-[#1E3A8A] bg-gradient-to-br from-amber-200 to-amber-400"></div>
              <div class="h-9 w-9 rounded-full border-2 border-[#1E3A8A] bg-gradient-to-br from-pink-200 to-pink-400"></div>
              <div class="h-9 w-9 rounded-full border-2 border-[#1E3A8A] bg-gradient-to-br from-green-200 to-green-400"></div>
              <div class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#1E3A8A] bg-white text-[10px] font-bold text-[#1E3A8A]">+9k</div>
            </div>
            <span class="text-xs text-blue-100/90 sm:text-sm">
              Trusted by <strong class="text-white">9,000+</strong> shoppers
            </span>
          </div>
        </div>

        <div class="relative hidden min-h-[420px] w-1/2 items-center justify-center lg:flex">
          <div class="absolute right-12 top-12 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <img src="/marketplace.png" alt="Featured shopping products" class="relative z-10 h-[360px] w-full object-contain drop-shadow-2xl" />
          <div class="absolute bottom-8 right-8 rounded-2xl border border-white/20 bg-white/95 p-4 shadow-2xl backdrop-blur-sm">
            <p class="text-[10px] font-semibold uppercase tracking-wider text-[#475569]">Shopping made easy</p>
            <p class="mt-1 text-sm font-bold text-[#0F172A]">Everything you need!</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ BENEFITS ============ -->
    <section class="mx-auto max-w-[1600px] px-4 pt-6 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#E5E7EB] lg:grid-cols-4 dark:border-[#2E3548] dark:bg-[#2E3548]">
        <UiFeatureCard
          v-for="benefit in benefits"
          :key="benefit.title"
          :icon="benefit.icon"
          :title="benefit.title"
          :description="benefit.description"
        />
      </div>
    </section>

    <!-- ============ CATEGORIES ============ -->
    <section class="mx-auto max-w-[1600px] px-4 pt-9 sm:px-6 lg:px-8 lg:pt-12">
      <UiSectionHeader
        title="Shop by Category"
        subtitle="Find exactly what you're looking for"
        view-all-to="/category"
      />

      <!-- Loading skeleton -->
      <div
        v-if="categoriesLoading"
        class="flex gap-3 overflow-x-auto pb-3 sm:gap-4 lg:grid lg:grid-cols-8 lg:gap-5 lg:pb-0"
      >
        <div
          v-for="i in 8"
          :key="i"
          class="w-[110px] shrink-0 sm:w-[130px] lg:w-full"
        >
          <div class="aspect-square animate-pulse rounded-2xl bg-[#E5E7EB] dark:bg-[#1B202E]" />
          <div class="mx-auto mt-2.5 h-3 w-2/3 animate-pulse rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
        </div>
      </div>

      <!-- Categories list -->
      <div
        v-else-if="categories.length > 0"
        class="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 scrollbar-hide sm:gap-4 lg:grid lg:grid-cols-8 lg:gap-5 lg:overflow-visible lg:pb-0"
      >
        <CategoryCard
          v-for="category in categories"
          :key="category.slug"
          :category="category"
        />
      </div>

      <!-- Empty -->
      <div
        v-else
        class="rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-12 text-center dark:border-[#2E3548] dark:bg-[#121621]"
      >
        <p class="text-[14px] font-medium text-[#0F172A] dark:text-[#EDF1F7]">
          No categories available yet
        </p>
        <p class="mt-1 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
          Check back soon
        </p>
      </div>
    </section>

    <!-- ============ BEST SELLERS ============ -->
    <section class="mx-auto max-w-[1600px] px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <UiSectionHeader
        title="Best Sellers"
        subtitle="Popular products customers love"
        view-all-to="/best-sellers"
      />

      <!-- Loading skeleton -->
      <div
        v-if="bestSellersLoading"
        class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5"
      >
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

      <!-- Products -->
      <div
        v-else-if="bestSellers.length > 0"
        class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5"
      >
        <ProductCard
          v-for="product in bestSellers"
          :key="product.id"
          :product="product"
          :is-wishlisted="isWishlisted(product)"
          @add-to-cart="onAddToCart"
          @toggle-wishlist="onToggleWishlist"
        />
      </div>

      <!-- Empty -->
      <div
        v-else
        class="rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-16 text-center dark:border-[#2E3548] dark:bg-[#121621]"
      >
        <p class="text-[14px] font-medium text-[#0F172A] dark:text-[#EDF1F7]">
          No best sellers yet
        </p>
        <p class="mt-1 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
          Check back soon for popular products
        </p>
      </div>
    </section>

  </div>
</template>

<style scoped>
.scrollbar-hide {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>