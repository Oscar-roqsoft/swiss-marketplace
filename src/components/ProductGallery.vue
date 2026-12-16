<template>
    <div>
      <!-- Main image -->
      <div
        class="group relative aspect-square overflow-hidden rounded-3xl border border-[#E5E7EB]
               bg-[#F8FAFC] dark:border-[#2E3548] dark:bg-[#141926]"
      >
        <img
          :src="images[activeIndex]"
          :alt="alt"
          class="h-full w-full object-contain p-10 transition-transform duration-500 group-hover:scale-[1.02]"
        />
  
        <!-- Discount badge -->
        <span
          v-if="discount"
          class="absolute left-5 top-5 rounded-lg bg-[#10B981] px-2.5 py-1 text-[13px] font-bold leading-none text-white shadow-sm dark:bg-[#34D399] dark:text-[#080B14]"
        >
          −{{ discount }}%
        </span>
  
        <!-- Image counter -->
        <div
          v-if="images.length > 1"
          class="absolute bottom-5 right-5 rounded-full bg-[#0F172A]/70 px-3 py-1 text-xs font-medium leading-none text-white backdrop-blur-sm dark:bg-black/60"
        >
          {{ activeIndex + 1 }} / {{ images.length }}
        </div>
  
        <!-- Nav arrows -->
        <template v-if="images.length > 1">
          <button
            type="button"
            aria-label="Previous image"
            @click="prev"
            class="absolute left-5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full
                   bg-white/95 text-[#0F172A] opacity-0 shadow-md backdrop-blur-sm transition
                   group-hover:opacity-100 hover:bg-white active:scale-95
                   dark:bg-[#121621]/95 dark:text-[#EDF1F7] dark:hover:bg-[#121621]"
          >
            <ChevronLeft class="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            @click="next"
            class="absolute right-5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full
                   bg-white/95 text-[#0F172A] opacity-0 shadow-md backdrop-blur-sm transition
                   group-hover:opacity-100 hover:bg-white active:scale-95
                   dark:bg-[#121621]/95 dark:text-[#EDF1F7] dark:hover:bg-[#121621]"
          >
            <ChevronRight class="h-4 w-4" />
          </button>
        </template>
      </div>
  
      <!-- Thumbnails -->
      <div v-if="images.length > 1" class="mt-4 flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide">
        <button
          v-for="(img, i) in images"
          :key="i"
          type="button"
          :aria-label="`View image ${i + 1}`"
          @click="activeIndex = i"
          class="relative aspect-square w-[72px] shrink-0 overflow-hidden rounded-xl border-2 bg-[#F8FAFC] p-2 transition dark:bg-[#141926]"
          :class="i === activeIndex
            ? 'border-[#2563EB] dark:border-[#3B82F6]'
            : 'border-[#E5E7EB] hover:border-[#CBD5E1] dark:border-[#2E3548] dark:hover:border-[#475569]'"
        >
          <img :src="img" :alt="`${alt} ${i + 1}`" class="h-full w-full object-contain" />
        </button>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, watch } from 'vue'
  import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
  
  const props = defineProps({
    images:   { type: Array, required: true },
    alt:      { type: String, default: '' },
    discount: { type: Number, default: 0 }
  })
  
  const activeIndex = ref(0)
  watch(() => props.images, () => { activeIndex.value = 0 })
  
  const next = () => { activeIndex.value = (activeIndex.value + 1) % props.images.length }
  const prev = () => { activeIndex.value = (activeIndex.value - 1 + props.images.length) % props.images.length }
  </script>
  
  <style scoped>
  .scrollbar-hide { scrollbar-width: none; -ms-overflow-style: none; }
  .scrollbar-hide::-webkit-scrollbar { display: none; }
  </style>