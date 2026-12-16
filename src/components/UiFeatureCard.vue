<template>
    <div
      class="group flex items-center gap-3 bg-white p-4 transition hover:bg-[#F7F8FA] sm:p-5
             dark:bg-[#121621] dark:hover:bg-[#1B202E]"
    >
      <div
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl
               bg-[#2563EB]/10 text-[#2563EB] transition group-hover:scale-105 sm:h-12 sm:w-12
               dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]"
      >
        <component :is="icon" class="h-5 w-5 sm:h-6 sm:w-6" />
      </div>
  
      <div class="min-w-0">
        <h3 class="truncate text-xs font-bold text-[#0F172A] sm:text-sm dark:text-[#EDF1F7]">
          {{ title }}
        </h3>
        <p class="mt-0.5 truncate text-[10px] text-[#475569] sm:text-xs dark:text-[#94A3B8]">
          {{ description }}
        </p>
      </div>
    </div>
  </template>
  
  <script setup>
  defineProps({
    icon:        { type: [Object, Function], required: true },
    title:       { type: String, required: true },
    description: { type: String, default: '' }
  })
  </script>