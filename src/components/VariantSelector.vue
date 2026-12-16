<template>
    <div>
      <div class="mb-3 flex items-baseline justify-between">
        <h3 class="text-xs font-semibold uppercase tracking-[0.04em] text-[#64748B] dark:text-[#94A3B8]">
          {{ label }}
        </h3>
        <span v-if="selected" class="text-sm font-medium text-[#0F172A] dark:text-[#EDF1F7]">
          {{ selected }}
        </span>
      </div>
  
      <!-- Color -->
      <div v-if="type === 'color'" class="flex flex-wrap gap-3">
        <button
          v-for="opt in options"
          :key="opt.value"
          type="button"
          :aria-label="opt.label"
          :aria-pressed="modelValue === opt.value"
          @click="$emit('update:modelValue', opt.value)"
          class="relative flex h-10 w-10 items-center justify-center rounded-full transition-transform"
          :class="modelValue === opt.value ? 'scale-105' : ''"
        >
          <span
            class="absolute inset-0 rounded-full border-2 transition"
            :class="modelValue === opt.value
              ? 'border-[#2563EB] dark:border-[#3B82F6]'
              : 'border-[#E5E7EB] hover:border-[#CBD5E1] dark:border-[#2E3548] dark:hover:border-[#475569]'"
          />
          <span
            class="h-7 w-7 rounded-full"
            :style="{ backgroundColor: opt.color }"
          />
        </button>
      </div>
  
      <!-- Size -->
      <div v-else class="flex flex-wrap gap-2">
        <button
          v-for="opt in options"
          :key="opt.value"
          type="button"
          :disabled="opt.disabled"
          :aria-pressed="modelValue === opt.value"
          @click="$emit('update:modelValue', opt.value)"
          class="inline-flex h-10 min-w-[52px] items-center justify-center rounded-lg border px-4 text-sm font-semibold transition"
          :class="[
            opt.disabled
              ? 'cursor-not-allowed border-[#F3F4F6] bg-[#F3F4F6] text-[#CBD5E1] line-through dark:border-[#1B202E] dark:bg-[#1B202E] dark:text-[#475569]'
              : modelValue === opt.value
                ? 'border-[#2563EB] bg-[#2563EB] text-white dark:border-[#3B82F6] dark:bg-[#3B82F6]'
                : 'border-[#E5E7EB] bg-white text-[#0F172A] hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]'
          ]"
        >
          {{ opt.label }}
        </button>
      </div>
    </div>
  </template>
  
  <script setup>
  import { computed } from 'vue'
  
  const props = defineProps({
    label:      { type: String, required: true },
    type:       { type: String, default: 'size' },
    options:    { type: Array, required: true },
    modelValue: { type: [String, Number], default: null }
  })
  defineEmits(['update:modelValue'])
  
  const selected = computed(
    () => props.options.find(o => o.value === props.modelValue)?.label
  )
  </script>