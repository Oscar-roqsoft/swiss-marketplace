<template>
    <NuxtLink
      :to="`/category/`"
      class="group w-[110px] shrink-0 snap-start sm:w-[130px] lg:w-full"
    >
      <div
        class="relative flex aspect-square items-center justify-center overflow-hidden
               rounded-2xl border border-[#E5E7EB] bg-[#F3F4F6] transition
               group-hover:border-[#2563EB] group-hover:shadow-lg group-hover:shadow-[#2563EB]/10
               dark:border-[#2E3548] dark:bg-[#1B202E] dark:group-hover:border-[#3B82F6]"
      >
        <img
          :src="category.image"
          :alt="category.name"
          loading="lazy"
          class="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
  
        <div
          class="absolute inset-0 flex items-center justify-center bg-[#2563EB]/0 opacity-0
                 transition group-hover:bg-[#2563EB]/10 group-hover:opacity-100
                 dark:group-hover:bg-[#3B82F6]/15"
        >
          <div class="rounded-full bg-white/95 p-2 shadow-lg dark:bg-[#121621]/95">
            <component
              :is="category.icon"
              class="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]"
            />
          </div>
        </div>
      </div>
  
      <p
        class="mt-2.5 text-center text-[11px] font-semibold text-[#475569] transition
               group-hover:text-[#2563EB] sm:text-xs
               dark:text-[#94A3B8] dark:group-hover:text-[#60A5FA]"
      >
        {{ category.name }}
      </p>
    </NuxtLink>
  </template>
  
  <script setup>
  defineProps({
    category: {
      type: Object,
      required: true
      // { name: 'Electronics', icon: Laptop, image: '/...' }
    }
  })
  </script>