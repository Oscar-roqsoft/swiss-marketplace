<script setup>
import { computed, onMounted } from 'vue'
import { ChevronRight, ArrowRight, Package, Laptop, Shirt, House, Sparkles, Dumbbell, Gamepad2, Car, BookOpen, Stethoscope, Baby } from 'lucide-vue-next'

// ─── Explicit imports ──────────────────────────────────
import { useCategoriesStore } from '@/stores/categories'
import { useCategoriesActions } from '@/composables/actions/categories'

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
  stethoscope: Stethoscope, health: Stethoscope,
  baby: Baby, 'kids-fashion': Baby,
}
const getIcon = (name) =>
  iconMap[name?.toLowerCase()] || iconMap[name?.toLowerCase().replace('-', '')] || Package

// ─── Store + actions ───────────────────────────────────
const categoriesStore = useCategoriesStore()
const categoriesActions = useCategoriesActions()

// ─── Fetch on mount (cache-aware) ──────────────────────
onMounted(async () => {
  await categoriesActions.fetchCategories()
})

// ─── Computed ──────────────────────────────────────────
const categories = computed(() =>
  categoriesStore.categories.map((c) => ({
    ...c,
    icon: getIcon(c.icon),
  }))
)

const topCategories = computed(() =>
  categories.value
    .filter((c) => c.count > 0)
    .sort((a, b) => b.count - a.count)
)

const otherCategories = computed(() =>
  categories.value.filter((c) => c.count === 0)
)

const isLoading = computed(() => categoriesStore.loading && categoriesStore.isEmpty)
</script>

<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-8 sm:px-6 lg:px-10 lg:py-10 dark:bg-[#080B14]">
    <div class="mx-auto max-w-[1600px]">

      <!-- Breadcrumb -->
      <nav class="mb-6 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
        <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
        <ChevronRight class="h-3.5 w-3.5" />
        <span class="text-[#0F172A] dark:text-[#EDF1F7]">Categories</span>
      </nav>

      <!-- Header -->
      <div class="mb-10">
        <h1 class="text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] sm:text-[40px] dark:text-[#EDF1F7]">
          Browse categories
        </h1>
        <p class="mt-2 max-w-lg text-[15px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          Explore our full range of products across {{ categories.length }} categories — from everyday essentials to specialty items.
        </p>
      </div>

      <!-- Loading skeleton -->
      <div v-if="isLoading" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <div
          v-for="i in 8"
          :key="i"
          class="animate-pulse overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white dark:border-[#2E3548] dark:bg-[#121621]"
        >
          <div class="aspect-[4/3] bg-[#E5E7EB] dark:bg-[#1B202E]" />
          <div class="h-16 p-4">
            <div class="h-3 w-1/2 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
          </div>
        </div>
      </div>

      <!-- Empty (no categories from API) -->
      <div
        v-else-if="categories.length === 0"
        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-20 text-center dark:border-[#2E3548] dark:bg-[#121621]"
      >
        <div class="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#F3F4F6] dark:bg-[#1B202E]">
          <Package class="h-9 w-9 text-[#94A3B8] dark:text-[#64748B]" />
        </div>
        <h2 class="text-[17px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
          No categories yet
        </h2>
        <p class="mt-1.5 max-w-sm text-[14px] text-[#64748B] dark:text-[#94A3B8]">
          Check back soon — we're adding new categories all the time.
        </p>
        <NuxtLink
          to="/shop"
          class="mt-6 inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
        >
          Browse products
          <ArrowRight class="h-4 w-4" />
        </NuxtLink>
      </div>

      <!-- Content -->
      <div v-else>

        <!-- Top categories (with products) -->
        <section v-if="topCategories.length > 0" class="mb-14">
          <div class="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 class="text-[20px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
                Popular categories
              </h2>
              <p class="mt-1 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                Most browsed by our customers
              </p>
            </div>

            <NuxtLink
              to="/shop"
              class="group inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-[#2563EB] transition hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#3B82F6]"
            >
              All products
              <ChevronRight class="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </NuxtLink>
          </div>

          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <CategoryGridCard
              v-for="cat in topCategories"
              :key="cat.slug"
              :category="cat"
            />
          </div>
        </section>

        <!-- Other categories (no products yet) -->
        <section v-if="otherCategories.length > 0">
          <div class="mb-5">
            <h2 class="text-[20px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
              More categories
            </h2>
            <p class="mt-1 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
              Coming soon
            </p>
          </div>

          <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            <NuxtLink
              v-for="cat in otherCategories"
              :key="cat.slug"
              :to="`/category/${cat.slug}`"
              class="group flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-white p-4 transition hover:border-[#2563EB]/30 dark:border-[#2E3548] dark:bg-[#121621] dark:hover:border-[#3B82F6]/40"
            >
              <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F3F4F6] text-[#94A3B8] dark:bg-[#1B202E] dark:text-[#64748B]">
                <component :is="cat.icon" class="h-[18px] w-[18px]" />
              </div>
              <div class="min-w-0">
                <p class="truncate text-[13px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  {{ cat.name }}
                </p>
                <p class="truncate text-[11px] text-[#94A3B8] dark:text-[#64748B]">
                  {{ cat.tagline }}
                </p>
              </div>
            </NuxtLink>
          </div>
        </section>

      </div>

    </div>
  </div>
</template>