<template>
    <div class="space-y-8">
  
      <!-- Categories -->
      <section>
        <h3 class="mb-4 text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
          Categories
        </h3>
        <ul class="space-y-0.5">
          <li v-for="cat in categories" :key="cat.slug">
            <label
              class="group flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5
                     text-sm font-medium text-[#475569] transition
                     hover:bg-[#2563EB]/8 hover:text-[#2563EB]
                     dark:text-[#94A3B8] dark:hover:bg-[#3B82F6]/12 dark:hover:text-[#60A5FA]"
            >
              <span class="flex items-center gap-3">
                <span class="relative flex h-4 w-4 items-center justify-center">
                  <input
                    type="checkbox"
                    :value="cat.slug"
                    v-model="filters.categories"
                    class="peer h-4 w-4 cursor-pointer appearance-none rounded border-2
                           border-[#CBD5E1] bg-transparent transition
                           checked:border-[#2563EB] checked:bg-[#2563EB]
                           dark:border-[#475569] dark:checked:border-[#3B82F6] dark:checked:bg-[#3B82F6]"
                  />
                  <Check
                    class="pointer-events-none absolute h-3 w-3 text-white opacity-0 transition
                           peer-checked:opacity-100"
                  />
                </span>
                {{ cat.name }}
              </span>
              <span class="text-[11px] font-normal tabular-nums text-[#94A3B8] dark:text-[#64748B]">
                {{ cat.count }}
              </span>
            </label>
          </li>
        </ul>
      </section>
  
      <!-- Price -->
      <section class="border-t border-[#E5E7EB] pt-7 dark:border-[#2E3548]">
        <h3 class="mb-4 text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
          Price Range
        </h3>
        <div class="flex items-center gap-2">
          <input
            type="number"
            v-model.number="filters.priceMin"
            placeholder="Min"
            min="0"
            class="h-10 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm text-[#0F172A]
                   outline-none transition placeholder:text-[#94A3B8]
                   focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10
                   dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#EDF1F7]
                   dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6]
                   dark:focus:ring-[#3B82F6]/15"
          />
          <span class="text-sm text-[#94A3B8] dark:text-[#64748B]">–</span>
          <input
            type="number"
            v-model.number="filters.priceMax"
            placeholder="Max"
            min="0"
            class="h-10 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm text-[#0F172A]
                   outline-none transition placeholder:text-[#94A3B8]
                   focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10
                   dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#EDF1F7]
                   dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6]
                   dark:focus:ring-[#3B82F6]/15"
          />
        </div>
      </section>
  
      <!-- Rating -->
      <section class="border-t border-[#E5E7EB] pt-7 dark:border-[#2E3548]">
        <h3 class="mb-4 text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
          Rating
        </h3>
        <div class="space-y-0.5">
          <button
            v-for="rating in [4, 3, 2]"
            :key="rating"
            type="button"
            @click="filters.minRating = filters.minRating === rating ? null : rating"
            class="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition"
            :class="filters.minRating === rating
              ? 'bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]'
              : 'text-[#475569] hover:bg-[#F3F4F6] dark:text-[#94A3B8] dark:hover:bg-[#1B202E]'"
          >
            <span class="flex items-center gap-1">
              <Star
                v-for="i in rating"
                :key="i"
                class="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]"
              />
              <span class="ml-1">& up</span>
            </span>
            <Check
              v-if="filters.minRating === rating"
              class="h-4 w-4"
            />
          </button>
        </div>
      </section>
  
      <!-- Availability -->
      <section class="border-t border-[#E5E7EB] pt-7 dark:border-[#2E3548]">
        <h3 class="mb-4 text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
          Availability
        </h3>
        <label class="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium
                      text-[#475569] transition hover:bg-[#F3F4F6] dark:text-[#94A3B8] dark:hover:bg-[#1B202E]">
          <span class="relative flex h-4 w-4 items-center justify-center">
            <input
              type="checkbox"
              v-model="filters.inStockOnly"
              class="peer h-4 w-4 cursor-pointer appearance-none rounded border-2
                     border-[#CBD5E1] bg-transparent transition
                     checked:border-[#2563EB] checked:bg-[#2563EB]
                     dark:border-[#475569] dark:checked:border-[#3B82F6] dark:checked:bg-[#3B82F6]"
            />
            <Check class="pointer-events-none absolute h-3 w-3 text-white opacity-0 transition peer-checked:opacity-100" />
          </span>
          In stock only
        </label>
      </section>
  
      <!-- Reset -->
      <button
        v-if="hasActiveFilters"
        type="button"
        @click="reset"
        class="w-full rounded-xl border border-[#E5E7EB] bg-white py-2.5 text-sm font-semibold
               text-[#475569] transition hover:border-[#2563EB] hover:text-[#2563EB]
               dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#94A3B8]
               dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
      >
        Clear all filters
      </button>
  
    </div>
  </template>
  
  <script setup>
  import { Star, Check } from 'lucide-vue-next'
  
  defineProps({
    categories: { type: Array, required: true }
  })
  
  const { filters, reset, activeCount } = useProductFilters()
  const hasActiveFilters = computed(() => activeCount.value > 0)
  </script>