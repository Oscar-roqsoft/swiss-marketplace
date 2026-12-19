<template>
    <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-10 sm:px-6 lg:px-10 lg:py-14 dark:bg-[#080B14]">
      <div class=" max-w-3xl">
  
        <!-- Breadcrumb -->
        <nav class="mb-8 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
          <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
          <ChevronRight class="h-3.5 w-3.5" />
          <span class="text-[#0F172A] dark:text-[#EDF1F7]">{{ title }}</span>
        </nav>
  
        <!-- Header -->
        <div class="mb-10">
          <h1 class="text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] sm:text-[40px] dark:text-[#EDF1F7]">
            {{ title }}
          </h1>
          <p v-if="subtitle" class="mt-3 text-[15px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
            {{ subtitle }}
          </p>
          <p v-if="updated" class="mt-4 text-[12px] font-medium uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
            Last updated: {{ updated }}
          </p>
        </div>
  
        <!-- Content -->
        <div class="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-10 dark:border-[#2E3548] dark:bg-[#121621]">
          <div class="prose prose-sm max-w-none dark:prose-invert
                      prose-headings:font-semibold prose-headings:tracking-[-0.01em]
                      prose-headings:text-[#0F172A] dark:prose-headings:text-[#EDF1F7]
                      prose-h2:mt-10 prose-h2:text-[20px]
                      prose-h3:mt-6 prose-h3:text-[16px]
                      prose-p:leading-[1.7] prose-p:text-[#475569] dark:prose-p:text-[#94A3B8]
                      prose-li:text-[#475569] dark:prose-li:text-[#94A3B8]
                      prose-strong:text-[#0F172A] dark:prose-strong:text-[#EDF1F7]
                      prose-a:text-[#2563EB] dark:prose-a:text-[#60A5FA]
                      prose-a:no-underline hover:prose-a:underline">
            <slot />
          </div>
        </div>
  
      </div>
    </div>
  </template>
  
  <script setup>
  import { ChevronRight } from 'lucide-vue-next'
  
  defineProps({
    title:    { type: String, required: true },
    subtitle: { type: String, default: '' },
    updated:  { type: String, default: '' }
  })
  </script>