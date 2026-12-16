<template>
    <NuxtLink
      :to="`/category/${category.slug}`"
      class="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#2563EB]/30 hover:shadow-xl hover:shadow-[#0F172A]/5 dark:border-[#2E3548] dark:bg-[#121621] dark:hover:border-[#3B82F6]/40 dark:hover:shadow-black/40"
    >
      <!-- Image -->
      <div class="relative aspect-[4/3] overflow-hidden bg-[#F3F4F6] dark:bg-[#1B202E]">
        <img
          :src="category.image"
          :alt="category.name"
          loading="lazy"
          class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
  
        <!-- Gradient overlay -->
        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
  
        <!-- Icon badge -->
        <div
          class="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#2563EB] backdrop-blur-sm transition dark:bg-[#121621]/90 dark:text-[#60A5FA]"
        >
          <component :is="category.icon" class="h-[18px] w-[18px]" />
        </div>
  
        <!-- Count badge -->
        <div
          class="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-[#0F172A] backdrop-blur-sm dark:bg-[#121621]/90 dark:text-[#EDF1F7]"
        >
          {{ category.count }} {{ category.count === 1 ? 'item' : 'items' }}
        </div>
  
        <!-- Category name (overlay) -->
        <div class="absolute bottom-0 left-0 right-0 p-4">
          <h3 class="text-[17px] font-bold tracking-[-0.01em] text-white">
            {{ category.name }}
          </h3>
          <p class="mt-0.5 text-[12px] text-white/80">
            {{ category.tagline }}
          </p>
        </div>
      </div>
  
      <!-- Footer -->
      <div class="flex items-center justify-between p-4">
        <span class="text-[12px] font-medium text-[#64748B] dark:text-[#94A3B8]">
          Browse products
        </span>
        <span
          class="inline-flex items-center gap-1 text-[12px] font-semibold text-[#2563EB] transition group-hover:gap-1.5 dark:text-[#60A5FA]"
        >
          Explore
          <ChevronRight class="h-3.5 w-3.5" />
        </span>
      </div>
    </NuxtLink>
  </template>
  
  <script setup>
  import { ChevronRight } from 'lucide-vue-next'
  
  defineProps({
    category: {
      type: Object,
      required: true
      // { slug, name, tagline, count, image, icon }
    }
  })
  </script>