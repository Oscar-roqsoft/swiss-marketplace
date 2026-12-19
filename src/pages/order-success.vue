<script setup>
import { computed } from 'vue'
import {
  Check, Package, Truck, Home, Mail, ChevronRight,
  Copy, MapPin, CreditCard, Clock, Star
} from 'lucide-vue-next'

const route = useRoute()
const ordersStore = useOrdersStore()

const orderId = computed(() => String(route.query.id || 'EMX-000000'))
const email = computed(() => String(route.query.email || 'your email'))

// Try to find the actual order
const order = computed(() => ordersStore.getById(orderId.value))

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

const copyOrderId = () => {
  if (navigator.clipboard) navigator.clipboard.writeText(orderId.value)
}
</script>

<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-12 sm:px-6 lg:px-8 dark:bg-[#080B14]">
    <div class="mx-auto max-w-2xl">

      <!-- Success card -->
      <div class="rounded-2xl border border-[#E5E7EB] bg-white p-8 text-center sm:p-12 dark:border-[#2E3548] dark:bg-[#121621]">

        <!-- Icon -->
        <div class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#10B981]/10 dark:bg-[#34D399]/10">
          <div class="flex h-12 w-12 items-center justify-center rounded-full bg-[#10B981] dark:bg-[#34D399]">
            <Check class="h-6 w-6 text-white dark:text-[#080B14]" stroke-width="3" />
          </div>
        </div>

        <h1 class="text-[26px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
          Order confirmed!
        </h1>
        <p class="mt-2 text-[14px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          Thank you for your purchase. We've received your order and will process it shortly.
        </p>

        <!-- Order info card -->
        <div class="mx-auto mt-8 max-w-md rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-5 dark:border-[#2E3548] dark:bg-[#1B202E]">

          <!-- Order number -->
          <div class="flex items-center justify-between border-b border-[#E5E7EB] pb-3 dark:border-[#2E3548]">
            <span class="text-[13px] font-medium text-[#64748B] dark:text-[#94A3B8]">Order number</span>
            <div class="flex items-center gap-1.5">
              <span class="text-[14px] font-bold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                {{ orderId }}
              </span>
              <button
                type="button"
                @click="copyOrderId"
                aria-label="Copy order number"
                class="rounded-md p-1 text-[#94A3B8] transition hover:bg-[#E5E7EB] hover:text-[#0F172A] dark:text-[#64748B] dark:hover:bg-[#2E3548] dark:hover:text-[#EDF1F7]"
              >
                <Copy class="h-3 w-3" />
              </button>
            </div>
          </div>

          <!-- Estimated delivery -->
          <div class="flex items-center justify-between border-b border-[#E5E7EB] py-3 dark:border-[#2E3548]">
            <span class="text-[13px] font-medium text-[#64748B] dark:text-[#94A3B8]">Estimated delivery</span>
            <span class="text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              2–3 business days
            </span>
          </div>

          <!-- Total -->
          <div v-if="order" class="flex items-center justify-between pt-3">
            <span class="text-[13px] font-medium text-[#64748B] dark:text-[#94A3B8]">Total paid</span>
            <span class="text-[16px] font-bold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
              {{ formatPrice(order.total) }}
            </span>
          </div>
        </div>

        <!-- Actions -->
        <div class="mt-8 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <NuxtLink
            :to="`/account/orders/${orderId}`"
            class="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
          >
            <Package class="h-4 w-4" />
            View order details
          </NuxtLink>
          <NuxtLink
            to="/shop"
            class="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-6 text-[14px] font-medium text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
          >
            Continue shopping
          </NuxtLink>
        </div>

        <!-- Email note -->
        <p class="mt-6 text-[12px] text-[#94A3B8] dark:text-[#64748B]">
          A confirmation email has been sent to
          <span class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">{{ email }}</span>
        </p>
      </div>

      <!-- What's next -->
      <div class="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#2E3548] dark:bg-[#121621]">
        <h2 class="text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
          What happens next?
        </h2>

        <ol class="mt-5 space-y-4">
          <li class="flex items-start gap-3">
            <div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/10 text-[11px] font-bold text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
              1
            </div>
            <div>
              <p class="text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                Order confirmation email
              </p>
              <p class="mt-0.5 text-[13px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                We've sent the details to your inbox. Check spam if you don't see it.
              </p>
            </div>
          </li>

          <li class="flex items-start gap-3">
            <div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/10 text-[11px] font-bold text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
              2
            </div>
            <div>
              <p class="text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                Order prepared and shipped
              </p>
              <p class="mt-0.5 text-[13px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                Usually within 24 hours. You'll receive a tracking number by email.
              </p>
            </div>
          </li>

          <li class="flex items-start gap-3">
            <div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/10 text-[11px] font-bold text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
              3
            </div>
            <div>
              <p class="text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                Delivered to your door
              </p>
              <p class="mt-0.5 text-[13px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                Track in real time from your account. Expected in 2–3 business days.
              </p>
            </div>
          </li>
        </ol>

        <!-- Quick links -->
        <div class="mt-6 grid gap-2.5 border-t border-[#F3F4F6] pt-5 dark:border-[#1B202E] sm:grid-cols-3">
          <NuxtLink
            :to="`/track-order?id=${orderId}`"
            class="group flex items-center gap-2.5 rounded-lg border border-[#E5E7EB] bg-white p-3 transition hover:border-[#2563EB]/30 dark:border-[#2E3548] dark:bg-[#1B202E] dark:hover:border-[#3B82F6]/40"
          >
            <Truck class="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
            <span class="text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              Track order
            </span>
          </NuxtLink>

          <NuxtLink
            to="/account/orders"
            class="group flex items-center gap-2.5 rounded-lg border border-[#E5E7EB] bg-white p-3 transition hover:border-[#2563EB]/30 dark:border-[#2E3548] dark:bg-[#1B202E] dark:hover:border-[#3B82F6]/40"
          >
            <Package class="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
            <span class="text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              All orders
            </span>
          </NuxtLink>

          <NuxtLink
            to="/contact"
            class="group flex items-center gap-2.5 rounded-lg border border-[#E5E7EB] bg-white p-3 transition hover:border-[#2563EB]/30 dark:border-[#2E3548] dark:bg-[#1B202E] dark:hover:border-[#3B82F6]/40"
          >
            <Mail class="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
            <span class="text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              Get help
            </span>
          </NuxtLink>
        </div>
      </div>

    </div>
  </div>
</template>