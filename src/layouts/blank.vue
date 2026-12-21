<template>
    <div class="min-h-screen w-full bg-[#F7F8FA] text-[#0F172A] antialiased dark:bg-[#080B14] dark:text-[#EDF1F7]">
   
      <slot />
      <ToastContainer />
    </div>
  </template>

<script setup>
import { CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-vue-next'

const { toasts } = useNotify()
</script>