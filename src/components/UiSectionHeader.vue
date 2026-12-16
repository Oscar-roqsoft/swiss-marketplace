<template>
    <div class="mb-5 flex items-end justify-between gap-4">
      <div>
        <h2 class="text-lg font-bold text-[#0F172A] sm:text-xl lg:text-2xl dark:text-[#EDF1F7]">
          {{ title }}
        </h2>
        <p v-if="subtitle" class="mt-1 text-xs text-[#475569] sm:text-sm dark:text-[#94A3B8]">
          {{ subtitle }}
        </p>
      </div>
  
      <NuxtLink
        v-if="viewAllTo"
        :to="viewAllTo"
        class="group inline-flex shrink-0 items-center gap-1 text-xs font-semibold
               text-[#2563EB] transition hover:text-[#1D4ED8]
               dark:text-[#60A5FA] dark:hover:text-[#3B82F6] sm:text-sm"
      >
        {{ viewAllLabel }}
        <ChevronRight class="h-4 w-4 transition group-hover:translate-x-0.5" />
      </NuxtLink>
    </div>
  </template>
  
  <script setup>
  import { ChevronRight } from 'lucide-vue-next'
  
  defineProps({
    title:        { type: String, required: true },
    subtitle:     { type: String, default: '' },
    viewAllTo:    { type: String, default: '' },
    viewAllLabel: { type: String, default: 'View All' }
  })
  </script>