<template>
    <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-10 sm:px-6 lg:px-10 lg:py-14 dark:bg-[#080B14]">
      <div class=" max-w-4xl">
  
        <!-- Breadcrumb -->
        <nav class="mb-8 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
          <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
          <ChevronRight class="h-3.5 w-3.5" />
          <span class="text-[#0F172A] dark:text-[#EDF1F7]">Sell on e.mox</span>
        </nav>
  
        <!-- Hero -->
        <div class="mb-12 text-center">
          <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1.5 text-[12px] font-semibold text-[#2563EB] dark:border-[#1E3A8A]/50 dark:bg-[#1E3A8A]/30 dark:text-[#60A5FA]">
            <Sparkles class="h-3.5 w-3.5" />
            Start selling in 24 hours
          </div>
          <h1 class="text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] sm:text-[44px] dark:text-[#EDF1F7]">
            Sell on e.mox
          </h1>
          <p class="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
            Reach millions of customers across Nigeria, Ghana, and beyond.
            Zero setup fees. Fair commissions. Fast payouts.
          </p>
        </div>
  
        <!-- Benefits -->
        <div class="mb-12 grid gap-4 sm:grid-cols-3">
          <div
            v-for="benefit in benefits"
            :key="benefit.title"
            class="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]"
          >
            <div class="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
              <component :is="benefit.icon" class="h-[18px] w-[18px]" />
            </div>
            <h3 class="text-[14px] font-bold text-[#0F172A] dark:text-[#EDF1F7]">
              {{ benefit.title }}
            </h3>
            <p class="mt-1 text-[13px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              {{ benefit.desc }}
            </p>
          </div>
        </div>
  
        <!-- Steps -->
        <div class="mb-12 rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-10 dark:border-[#2E3548] dark:bg-[#121621]">
          <h2 class="text-[20px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
            How it works
          </h2>
  
          <ol class="mt-6 space-y-6">
            <li
              v-for="(step, i) in steps"
              :key="step.title"
              class="flex gap-4"
            >
              <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-[13px] font-bold text-white dark:bg-[#3B82F6]">
                {{ i + 1 }}
              </div>
              <div class="min-w-0 pt-1">
                <p class="text-[15px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  {{ step.title }}
                </p>
                <p class="mt-1 text-[13px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                  {{ step.desc }}
                </p>
              </div>
            </li>
          </ol>
        </div>
  
        <!-- Pricing -->
        <div class="mb-12">
          <h2 class="mb-5 text-[20px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
            Simple, transparent pricing
          </h2>
  
          <div class="grid gap-4 sm:grid-cols-2">
            <div class="rounded-2xl border-2 border-[#E5E7EB] bg-white p-6 dark:border-[#2E3548] dark:bg-[#121621]">
              <p class="text-[12px] font-semibold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                Standard
              </p>
              <p class="mt-2 text-[32px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
                8%
                <span class="text-[14px] font-medium text-[#64748B] dark:text-[#94A3B8]">per sale</span>
              </p>
              <ul class="mt-5 space-y-2.5 text-[13px]">
                <li v-for="item in ['Unlimited product listings', 'Standard payment processing', 'Weekly payouts', 'Email support']" :key="item" class="flex items-start gap-2 text-[#475569] dark:text-[#94A3B8]">
                  <Check class="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981] dark:text-[#34D399]" />
                  {{ item }}
                </li>
              </ul>
            </div>
  
            <div class="relative rounded-2xl border-2 border-[#2563EB] bg-white p-6 dark:border-[#3B82F6] dark:bg-[#121621]">
              <div class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#2563EB] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white dark:bg-[#3B82F6]">
                Most popular
              </div>
              <p class="text-[12px] font-semibold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                Pro
              </p>
              <p class="mt-2 text-[32px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
                5%
                <span class="text-[14px] font-medium text-[#64748B] dark:text-[#94A3B8]">per sale</span>
              </p>
              <ul class="mt-5 space-y-2.5 text-[13px]">
                <li v-for="item in ['Everything in Standard', 'Priority payment processing', 'Daily payouts', 'Marketing boost', 'Dedicated account manager']" :key="item" class="flex items-start gap-2 text-[#475569] dark:text-[#94A3B8]">
                  <Check class="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981] dark:text-[#34D399]" />
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
        </div>
  
        <!-- CTA -->
        <div class="rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB] p-8 text-center sm:p-10 dark:from-[#0A1120] dark:via-[#0F2A5C] dark:to-[#1D4ED8]">
          <h2 class="text-[24px] font-bold tracking-[-0.01em] text-white sm:text-[28px]">
            Ready to start selling?
          </h2>
          <p class="mx-auto mt-2 max-w-md text-[14px] text-blue-100/90">
            Join thousands of successful sellers on e.mox. Get started in minutes.
          </p>
          <div class="mt-6 flex flex-wrap justify-center gap-3">
            <NuxtLink
              to="/register"
              class="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-6 text-[14px] font-semibold text-[#1E3A8A] transition hover:bg-[#EFF6FF] active:scale-[0.98]"
            >
              Become a seller
              <ArrowRight class="h-4 w-4" />
            </NuxtLink>
            <NuxtLink
              to="/contact"
              class="inline-flex h-11 items-center gap-2 rounded-lg border border-white/30 bg-white/5 px-6 text-[14px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              Contact sales
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ChevronRight, Sparkles, TrendingUp, ShieldCheck, Truck, Check, ArrowRight } from 'lucide-vue-next'
  
  const benefits = [
    { icon: TrendingUp,  title: 'Reach more customers', desc: 'Tap into millions of shoppers across Nigeria, Ghana, and beyond.' },
    { icon: ShieldCheck, title: 'Secure payments',      desc: 'Every transaction is protected with industry-leading encryption.' },
    { icon: Truck,       title: 'Logistics support',    desc: 'Partner couriers handle delivery. Track every shipment.' }
  ]
  
  const steps = [
    { title: 'Create your seller account', desc: 'Sign up in minutes. No application fees, no monthly costs.' },
    { title: 'List your products',          desc: 'Upload photos, descriptions, and prices. Add variants (size, color).' },
    { title: 'Receive orders',              desc: 'Customers order directly from your storefront. Get notified instantly.' },
    { title: 'Ship & get paid',             desc: 'Ship to your customers and receive weekly payouts to your bank.' }
  ]
  </script>