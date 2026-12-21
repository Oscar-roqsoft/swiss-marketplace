<template>
    <Teleport to="body">
      <div class="pointer-events-none fixed bottom-4 right-4 z-[200] flex flex-col gap-2">
        <TransitionGroup
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="translate-x-4 opacity-0"
          leave-active-class="transition duration-200 ease-in"
          leave-to-class="translate-x-4 opacity-0"
        >
          <div
            v-for="toast in toasts"
            :key="toast.id"
            class="pointer-events-auto flex max-w-sm items-center gap-3 rounded-xl border px-4 py-3 shadow-lg backdrop-blur-sm"
            :class="{
              'border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981] dark:bg-[#34D399]/15 dark:text-[#34D399]': toast.type === 'success',
              'border-[#EF4444]/30 bg-[#EF4444]/10 text-[#EF4444] dark:bg-[#F87171]/15 dark:text-[#F87171]': toast.type === 'error',
              'border-[#2563EB]/30 bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]': toast.type === 'info',
              'border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#F59E0B] dark:bg-[#FBBF24]/15 dark:text-[#FBBF24]': toast.type === 'warning',
            }"
          >
            <component
              :is="iconFor(toast.type)"
              class="h-4 w-4 shrink-0"
            />
            <span class="text-[13px] font-medium">{{ toast.message }}</span>
          </div>
        </TransitionGroup>
      </div>
    </Teleport>
  </template>
  
  <script setup>
  import { CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-vue-next'
  
  const { toasts } = useNotify()
  
  const iconFor = (type) => {
    return {
      success: CheckCircle2,
      error: AlertCircle,
      info: Info,
      warning: AlertTriangle,
    }[type] || Info
  }
  </script>