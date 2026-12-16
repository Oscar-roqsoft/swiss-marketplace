<template>
    <div class="relative" ref="root">
      <button
        type="button"
        @click="open = !open"
        class="inline-flex h-11 items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4
               text-sm font-semibold text-[#0F172A] shadow-sm transition
               hover:border-[#2563EB]/50 hover:shadow-md
               dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7]
               dark:hover:border-[#3B82F6]/50"
        :aria-expanded="open"
        aria-haspopup="listbox"
      >
        <ArrowUpDown class="h-4 w-4 text-[#475569] dark:text-[#94A3B8]" />
        <span class="hidden sm:inline">{{ currentLabel }}</span>
        <ChevronDown
          class="h-4 w-4 text-[#94A3B8] transition-transform duration-200 dark:text-[#64748B]"
          :class="{ 'rotate-180': open }"
        />
      </button>
  
      <Transition
        enter-active-class="transition duration-150 ease-out"
        enter-from-class="scale-95 opacity-0 -translate-y-1"
        enter-to-class="scale-100 opacity-100 translate-y-0"
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="scale-100 opacity-100"
        leave-to-class="scale-95 opacity-0"
      >
        <ul
          v-if="open"
          role="listbox"
          class="absolute right-0 z-30 mt-2 w-64 origin-top-right rounded-xl border
                 border-[#E5E7EB] bg-white p-1.5 shadow-xl shadow-[#0F172A]/5
                 dark:border-[#2E3548] dark:bg-[#121621] dark:shadow-black/40"
        >
          <li v-for="opt in options" :key="opt.value">
            <button
              type="button"
              @click="select(opt.value)"
              class="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm
                     font-medium transition"
              :class="filters.sortBy === opt.value
                ? 'bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]'
                : 'text-[#475569] hover:bg-[#F3F4F6] dark:text-[#94A3B8] dark:hover:bg-[#1B202E]'"
            >
              {{ opt.label }}
              <Check v-if="filters.sortBy === opt.value" class="h-4 w-4" />
            </button>
          </li>
        </ul>
      </Transition>
    </div>
  </template>
  
  <script setup>
  import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
  import { ArrowUpDown, ChevronDown, Check } from 'lucide-vue-next'
  
  const { filters } = useProductFilters()
  
  const options = [
    { label: 'Featured',            value: 'featured' },
    { label: 'Price: Low → High',   value: 'price-asc' },
    { label: 'Price: High → Low',   value: 'price-desc' },
    { label: 'Highest rated',       value: 'rating' },
    { label: 'Newest',              value: 'newest' }
  ]
  
  const currentLabel = computed(
    () => options.find(o => o.value === filters.sortBy)?.label ?? 'Sort'
  )
  
  const open = ref(false)
  const root = ref(null)
  
  const select = (value) => {
    filters.sortBy = value
    open.value = false
  }
  
  const handleOutside = (e) => {
    if (root.value && !root.value.contains(e.target)) open.value = false
  }
  
  onMounted(() => document.addEventListener('click', handleOutside))
  onBeforeUnmount(() => document.removeEventListener('click', handleOutside))
  </script>