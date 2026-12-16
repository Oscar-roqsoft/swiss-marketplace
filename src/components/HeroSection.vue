<template>
    <section
      class="relative overflow-hidden bg-[#F7F8FA] dark:bg-[#080B14]"
    >
      <!-- Decorative background glow -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2
               rounded-full bg-gradient-to-br from-[#2563EB]/10 via-[#2563EB]/5 to-transparent
               blur-3xl dark:from-[#3B82F6]/20 dark:via-[#3B82F6]/5"
      />
  
      <!-- Subtle grid pattern -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#E5E7EB_1px,transparent_1px),linear-gradient(to_bottom,#E5E7EB_1px,transparent_1px)]
               bg-[size:48px_48px] opacity-[0.25]
               dark:bg-[linear-gradient(to_right,#2E3548_1px,transparent_1px),linear-gradient(to_bottom,#2E3548_1px,transparent_1px)]
               dark:opacity-[0.2]
               [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_60%,transparent_100%)]"
      />
  
      <div class="relative mx-auto max-w-[1600px] px-6 py-16 xl:px-10 xl:py-24">
  
        <!-- ============ MAIN HERO ============ -->
        <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
  
          <!-- ===== LEFT: Copy + CTA ===== -->
          <div class="max-w-2xl">
  
            <!-- Eyebrow badge -->
            <div
              class="mb-6 inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF]
                     px-3 py-1.5 text-xs font-semibold text-[#2563EB]
                     dark:border-[#1E3A8A]/50 dark:bg-[#1E3A8A]/30 dark:text-[#60A5FA]"
            >
              <span class="relative flex h-1.5 w-1.5">
                <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3B82F6] opacity-75"></span>
                <span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#3B82F6]"></span>
              </span>
              New: Free delivery on orders over CHF 100
            </div>
  
            <!-- Headline -->
            <h1
              class="text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0F172A]
                     sm:text-5xl lg:text-6xl
                     dark:text-[#EDF1F7]"
            >
              Everything you need.
              <br />
              <span class="text-[#2563EB] dark:text-[#3B82F6]">
                One trusted marketplace.
              </span>
            </h1>
  
            <!-- Subheadline -->
            <p
              class="mt-6 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg
                     dark:text-[#94A3B8]"
            >
              Discover products from verified Swiss and European sellers — with fast local
              delivery, secure payments, and a 30-day return promise.
            </p>
  
            <!-- CTA buttons -->
            <div class="mt-8 flex flex-wrap items-center gap-3">
  
              <NuxtLink
                to="/shop"
                class="group inline-flex h-12 items-center gap-2 rounded-xl bg-[#2563EB] px-6 text-sm
                       font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition
                       hover:bg-[#1D4ED8] hover:shadow-xl hover:shadow-[#2563EB]/30 active:scale-[0.98]
                       dark:bg-[#3B82F6] dark:shadow-[#3B82F6]/25 dark:hover:bg-[#60A5FA]"
              >
                Start shopping
                <ArrowRight class="h-4 w-4 transition group-hover:translate-x-0.5" />
              </NuxtLink>
  
              <NuxtLink
                to="/categories"
                class="inline-flex h-12 items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-6
                       text-sm font-semibold text-[#0F172A] shadow-sm transition
                       hover:border-[#2563EB] hover:text-[#2563EB] active:scale-[0.98]
                       dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7]
                       dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
              >
                <Grid3x3 class="h-4 w-4" />
                Browse categories
              </NuxtLink>
            </div>
  
            <!-- Social proof -->
            <div class="mt-10 flex items-center gap-5">
              <!-- Avatars -->
              <div class="flex -space-x-2">
                <div
                  v-for="(color, i) in avatarColors"
                  :key="i"
                  class="flex h-9 w-9 items-center justify-center rounded-full ring-2 ring-white text-[11px] font-bold text-white dark:ring-[#080B14]"
                  :style="{ backgroundColor: color.bg }"
                >
                  {{ color.initials }}
                </div>
                <div
                  class="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F4F6] text-[11px]
                         font-bold text-[#475569] ring-2 ring-white dark:bg-[#1B202E]
                         dark:text-[#94A3B8] dark:ring-[#080B14]"
                >
                  +9k
                </div>
              </div>
  
              <!-- Stars -->
              <div class="flex flex-col">
                <div class="flex items-center gap-1">
                  <Star v-for="i in 5" :key="i" class="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]" />
                </div>
                <p class="text-xs text-[#475569] dark:text-[#94A3B8]">
                  <span class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">4.9</span>
                  from 12,000+ reviews
                </p>
              </div>
            </div>
          </div>
  
          <!-- ===== RIGHT: Visual ===== -->
          <div class="relative">
  
            <!-- Floating product cards -->
            <div class="relative mx-auto aspect-square max-w-[520px]">
  
              <!-- Main card -->
              <div
                class="absolute inset-x-8 top-8 bottom-16 rotate-[-2deg] rounded-3xl bg-white p-4
                       shadow-2xl shadow-[#0F172A]/10 ring-1 ring-[#E5E7EB] transition duration-500
                       hover:rotate-0
                       dark:bg-[#121621] dark:shadow-black/40 dark:ring-[#2E3548]"
              >
                <div
                  class="flex h-full w-full items-center justify-center rounded-2xl
                         bg-gradient-to-br from-[#EFF6FF] via-[#F3F4F6] to-[#DBEAFE]
                         dark:from-[#1E3A8A]/30 dark:via-[#1B202E] dark:to-[#1E3A8A]/20"
                >
                  <Package class="h-24 w-24 text-[#2563EB]/60 dark:text-[#3B82F6]/60" />
                </div>
              </div>
  
              <!-- Top-left floating card -->
              <div
                class="absolute -left-4 top-4 rotate-[-6deg] rounded-2xl bg-white p-3 shadow-xl
                       ring-1 ring-[#E5E7EB] transition duration-500 hover:rotate-0
                       dark:bg-[#121621] dark:ring-[#2E3548]"
              >
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-10 w-10 items-center justify-center rounded-xl
                           bg-[#FBBF24]/15 text-[#F59E0B]"
                  >
                    <Truck class="h-5 w-5" />
                  </div>
                  <div>
                    <p class="text-xs font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                      Free delivery
                    </p>
                    <p class="text-[10px] text-[#475569] dark:text-[#94A3B8]">
                      Within 2–3 days
                    </p>
                  </div>
                </div>
              </div>
  
              <!-- Top-right floating card -->
              <div
                class="absolute -right-2 top-16 rotate-[8deg] rounded-2xl bg-white p-3 shadow-xl
                       ring-1 ring-[#E5E7EB] transition duration-500 hover:rotate-0
                       dark:bg-[#121621] dark:ring-[#2E3548]"
              >
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-10 w-10 items-center justify-center rounded-xl
                           bg-[#10B981]/15 text-[#10B981] dark:text-[#34D399]"
                  >
                    <ShieldCheck class="h-5 w-5" />
                  </div>
                  <div>
                    <p class="text-xs font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                      Secure payment
                    </p>
                    <p class="text-[10px] text-[#475569] dark:text-[#94A3B8]">
                      SSL protected
                    </p>
                  </div>
                </div>
              </div>
  
              <!-- Bottom-left floating card -->
              <div
                class="absolute -left-2 bottom-10 rotate-[4deg] rounded-2xl bg-white p-3 shadow-xl
                       ring-1 ring-[#E5E7EB] transition duration-500 hover:rotate-0
                       dark:bg-[#121621] dark:ring-[#2E3548]"
              >
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-10 w-10 items-center justify-center rounded-xl
                           bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/20 dark:text-[#60A5FA]"
                  >
                    <RotateCcw class="h-5 w-5" />
                  </div>
                  <div>
                    <p class="text-xs font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                      30-day returns
                    </p>
                    <p class="text-[10px] text-[#475569] dark:text-[#94A3B8]">
                      Hassle-free
                    </p>
                  </div>
                </div>
              </div>
  
              <!-- Bottom-right floating card -->
              <div
                class="absolute -right-2 bottom-4 rotate-[-3deg] rounded-2xl bg-white p-3 shadow-xl
                       ring-1 ring-[#E5E7EB] transition duration-500 hover:rotate-0
                       dark:bg-[#121621] dark:ring-[#2E3548]"
              >
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-10 w-10 items-center justify-center rounded-xl
                           bg-[#F87171]/15 text-[#EF4444] dark:text-[#F87171]"
                  >
                    <Sparkles class="h-5 w-5" />
                  </div>
                  <div>
                    <p class="text-xs font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                      Verified sellers
                    </p>
                    <p class="text-[10px] text-[#475569] dark:text-[#94A3B8]">
                      100% authentic
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
  
        <!-- ============ TRUST STRIP ============ -->
        <div
          class="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#E5E7EB]
                 bg-[#E5E7EB] md:grid-cols-4
                 dark:border-[#2E3548] dark:bg-[#2E3548]"
        >
          <div
            v-for="feature in trustFeatures"
            :key="feature.title"
            class="flex items-center gap-3 bg-white p-5 transition hover:bg-[#F7F8FA]
                   dark:bg-[#121621] dark:hover:bg-[#1B202E]"
          >
            <div
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl
                     bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]"
            >
              <component :is="feature.icon" class="h-5 w-5" />
            </div>
            <div class="min-w-0">
              <p class="truncate text-sm font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                {{ feature.title }}
              </p>
              <p class="truncate text-xs text-[#475569] dark:text-[#94A3B8]">
                {{ feature.subtitle }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </template>
  
  <script setup>
  import {
    ArrowRight, Grid3x3, Package, Truck, ShieldCheck, RotateCcw,
    Sparkles, Star, CreditCard, Headphones, Lock
  } from 'lucide-vue-next'
  
  const avatarColors = [
    { bg: '#3B82F6', initials: 'JM' },
    { bg: '#10B981', initials: 'AL' },
    { bg: '#F59E0B', initials: 'RK' },
    { bg: '#8B5CF6', initials: 'SB' },
  ]
  
  const trustFeatures = [
    { icon: Truck,      title: 'Fast delivery',    subtitle: '2–3 business days' },
    { icon: RotateCcw,  title: '30-day returns',   subtitle: 'No questions asked' },
    { icon: ShieldCheck, title: 'Secure checkout',  subtitle: 'Encrypted payments' },
    { icon: Headphones, title: 'Local support',    subtitle: 'DE · FR · IT · EN' },
  ]
  </script>