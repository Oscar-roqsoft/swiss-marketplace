<script setup>
import { ref, computed, onMounted } from 'vue'
import {
  Check, Package, Truck, Home, Mail, ChevronRight, Copy,
  MapPin, CreditCard, Clock, ArrowRight, Wallet, Star,
} from 'lucide-vue-next'

// ─── Explicit imports ──────────────────────────────────
import { useRoute } from 'vue-router'
import { useOrdersStore } from '@/stores/orders'
import { useOrdersActions } from '@/composables/actions/orders'
import {useCurrency} from '@/composables/utils/useCurrency'

definePageMeta({ middleware: 'auth' })

const route = useRoute()
const orders = useOrdersStore()
const ordersActions = useOrdersActions()
const { formatPrice } = useCurrency()

// ─── Params ────────────────────────────────────────────
const orderId = computed(() => String(route.query.id || ''))
const email = computed(() => String(route.query.email || ''))

// ─── Loading state ─────────────────────────────────────
const loading = ref(true)

onMounted(async () => {
  if (!orderId.value) {
    loading.value = false
    return
  }

  // Try to find in store first (in case we navigated from checkout)
  if (!orders.getById(orderId.value)) {
    await ordersActions.fetchOrder(orderId.value).catch(() => {})
  }

  loading.value = false
})

// ─── Order from store ──────────────────────────────────
const order = computed(() => orders.getById(orderId.value) || orders.current || null)

// ─── Helpers ───────────────────────────────────────────
const formatDate = (iso) => {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const copyOrderId = async () => {
  if (typeof navigator === 'undefined') return
  await navigator.clipboard.writeText(orderId.value)
}

const paymentMethodLabel = computed(() => {
  if (!order.value) return ''
  const m = order.value.paymentMethod
  return {
    wallet: 'Wallet',
    card: 'Credit / Debit card',
    transfer: 'Bank transfer',
    paypal: 'PayPal',
    opay: 'OPay',
  }[m] || m
})

// Delivery date estimate
const estimatedDelivery = computed(() => {
  if (!order.value) return ''
  const ordered = new Date(order.value.date || Date.now())
  const delivered = new Date(ordered.getTime() + 3 * 24 * 60 * 60 * 1000)
  return delivered.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
})
</script>

<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-12 sm:px-6 lg:px-8 dark:bg-[#080B14]">
    <div class="mx-auto max-w-3xl">

      <!-- Loading -->
      <div v-if="loading" class="animate-pulse rounded-2xl border border-[#E5E7EB] bg-white p-8 sm:p-12 dark:border-[#2E3548] dark:bg-[#121621]">
        <div class="mx-auto mb-6 h-16 w-16 rounded-full bg-[#E5E7EB] dark:bg-[#1B202E]" />
        <div class="mx-auto h-8 w-1/2 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
        <div class="mx-auto mt-3 h-4 w-2/3 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
      </div>

      <!-- Success card -->
      <div v-else class="rounded-2xl border border-[#E5E7EB] bg-white p-8 text-center sm:p-12 dark:border-[#2E3548] dark:bg-[#121621]">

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
                {{ order?.orderNumber || orderId }}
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
              {{ estimatedDelivery }}
            </span>
          </div>

          <!-- Payment -->
          <div v-if="order" class="flex items-center justify-between border-b border-[#E5E7EB] py-3 dark:border-[#2E3548]">
            <span class="text-[13px] font-medium text-[#64748B] dark:text-[#94A3B8]">Payment method</span>
            <span class="text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              {{ paymentMethodLabel }}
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
        <p v-if="email || order?.email" class="mt-6 text-[12px] text-[#94A3B8] dark:text-[#64748B]">
          A confirmation email has been sent to
          <span class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
            {{ email || order?.email }}
          </span>
        </p>
      </div>

      <!-- Order details preview (items + address) -->
      <div v-if="order" class="mt-6 grid gap-4 sm:grid-cols-2">

        <!-- Items -->
        <div class="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]">
          <h2 class="mb-4 flex items-center gap-2 text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
            <Package class="h-4 w-4" />
            Items ({{ order.items?.length || 0 }})
          </h2>

          <ul class="space-y-3">
            <li
              v-for="item in order.items"
              :key="`${item.id}-${item.color}-${item.size}`"
              class="flex items-center gap-3"
            >
              <div class="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] dark:border-[#2E3548] dark:bg-[#1B202E]">
                <img :src="item.image" :alt="item.name" class="h-full w-full object-contain p-1" />
              </div>
              <div class="min-w-0 flex-1">
                <p class="line-clamp-1 text-[13px] font-medium text-[#0F172A] dark:text-[#EDF1F7]">
                  {{ item.name }}
                </p>
                <p class="text-[11px] text-[#94A3B8] dark:text-[#64748B]">
                  Qty {{ item.quantity }}
                </p>
              </div>
              <span class="text-[13px] font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                {{ formatPrice(item.price * item.quantity) }}
              </span>
            </li>
          </ul>
        </div>

        <!-- Delivery address -->
        <div class="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]">
          <h2 class="mb-4 flex items-center gap-2 text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
            <MapPin class="h-4 w-4" />
            Delivery address
          </h2>

          <div v-if="order.address" class="space-y-0.5 text-[13px] text-[#475569] dark:text-[#94A3B8]">
            <p class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              {{ order.address.firstName }} {{ order.address.lastName }}
            </p>
            <p>{{ order.address.address }}</p>
            <p>{{ order.address.city }}, {{ order.address.state }} {{ order.address.postalCode }}</p>
            <p>{{ order.address.country }}</p>
            <p v-if="order.address.phone" class="pt-1">{{ order.address.phone }}</p>
          </div>
        </div>
      </div>

      <!-- What's next -->
      <div class="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#2E3548] dark:bg-[#121621]">
        <h2 class="text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
          What happens next?
        </h2>

        <ol class="mt-5 space-y-4">
          <li class="flex items-start gap-3">
            <div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#10B981]/10 text-[#10B981] dark:bg-[#34D399]/15 dark:text-[#34D399]">
              <Check class="h-3.5 w-3.5" stroke-width="3" />
            </div>
            <div>
              <p class="text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                Order confirmed
              </p>
              <p class="mt-0.5 text-[13px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                We've received your order and sent a confirmation email.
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