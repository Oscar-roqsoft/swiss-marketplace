<template>
    <div class="inline-flex items-center rounded-lg border border-[#E5E7EB] bg-white dark:border-[#2E3548] dark:bg-[#121621]">
      <button
        type="button"
        :disabled="modelValue <= min"
        aria-label="Decrease quantity"
        @click="decrement"
        class="flex h-10 w-10 items-center justify-center text-[#475569] transition
               hover:bg-[#F3F4F6] hover:text-[#0F172A] active:scale-95
               disabled:cursor-not-allowed disabled:opacity-40
               dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
      >
        <Minus class="h-4 w-4" />
      </button>
  
      <input
        type="number"
        :value="modelValue"
        :min="min"
        :max="max"
        @input="onInput"
        class="h-10 w-12 border-x border-[#E5E7EB] bg-transparent text-center text-sm font-semibold
               tabular-nums text-[#0F172A] outline-none
               [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none
               [&::-webkit-outer-spin-button]:appearance-none
               dark:border-[#2E3548] dark:text-[#EDF1F7]"
      />
  
      <button
        type="button"
        :disabled="modelValue >= max"
        aria-label="Increase quantity"
        @click="increment"
        class="flex h-10 w-10 items-center justify-center text-[#475569] transition
               hover:bg-[#F3F4F6] hover:text-[#0F172A] active:scale-95
               disabled:cursor-not-allowed disabled:opacity-40
               dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
      >
        <Plus class="h-4 w-4" />
      </button>
    </div>
  </template>
  
  <script setup>
  import { Minus, Plus } from 'lucide-vue-next'
  
  const props = defineProps({
    modelValue: { type: Number, default: 1 },
    min:        { type: Number, default: 1 },
    max:        { type: Number, default: 99 }
  })
  const emit = defineEmits(['update:modelValue'])
  
  const clamp = (n) => Math.max(props.min, Math.min(props.max, n))
  const decrement = () => emit('update:modelValue', clamp(props.modelValue - 1))
  const increment = () => emit('update:modelValue', clamp(props.modelValue + 1))
  const onInput = (e) => emit('update:modelValue', clamp(Number(e.target.value) || props.min))
  </script>