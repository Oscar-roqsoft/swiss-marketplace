<template>
    <div class="relative z-50" ref="root">
      <button
        type="button"
        @click="open = !open"
        :aria-expanded="open"
        aria-haspopup="listbox"
        class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 text-[13px] font-semibold text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
      >
        <span class="text-[11px]">{{ currency.symbol }}</span>
        <span>{{ currency.code }}</span>
        <ChevronDown class="h-3 w-3 transition" :class="{ 'rotate-180': open }" />
      </button>
  
      <Transition
        enter-active-class="transition duration-150 ease-out"
        enter-from-class="scale-95 opacity-0 -translate-y-1"
        leave-active-class="transition duration-100 ease-in"
        leave-to-class="scale-95 opacity-0"
      >
        <ul
          v-if="open"
          role="listbox"
          class="absolute right-0 z-30 mt-2 w-56 origin-top-right rounded-xl border border-[#E5E7EB] bg-white p-1.5 shadow-xl dark:border-[#2E3548] dark:bg-[#121621]"
        >
          <li v-for="c in currencies" :key="c.code">
            <button
              type="button"
              @click="select(c.code)"
              class="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-[13px] font-medium transition"
              :class="currencyCode === c.code
                ? 'bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]'
                : 'text-[#475569] hover:bg-[#F3F4F6] dark:text-[#94A3B8] dark:hover:bg-[#1B202E]'"
            >
              <span class="flex items-center gap-2">
                <span class="w-7 text-[11px]">{{ c.symbol }}</span>
                <span>{{ c.name }}</span>
              </span>
              <Check v-if="currencyCode === c.code" class="h-4 w-4" />
            </button>
          </li>
        </ul>
      </Transition>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted, onBeforeUnmount } from 'vue'
  import { ChevronDown, Check } from 'lucide-vue-next'
  import { useCurrency } from '@/composables/utils/useCurrency'
  const { currency, currencyCode, currencies, setCurrency } = useCurrency()
  
  const open = ref(false)
  const root = ref(null)
  
  const select = (code) => {
    setCurrency(code)
    open.value = false
  }
  
  const handleOutside = (e) => {
    if (root.value && !root.value.contains(e.target)) open.value = false
  }
  
  onMounted(() => document.addEventListener('click', handleOutside))
  onBeforeUnmount(() => document.removeEventListener('click', handleOutside))
  </script>