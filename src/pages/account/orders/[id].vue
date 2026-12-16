<script setup>
import { computed } from 'vue'
import {
  Package, Truck, Check, Home, ChevronRight, MapPin, CreditCard,
  Clock, Copy, ExternalLink
} from 'lucide-vue-next'

definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

const route = useRoute()
const orders = useOrdersStore()

const order = computed(() => orders.getById(route.params.id))

if (!order.value) {
  throw createError({ statusCode: 404, statusMessage: 'Order not found' })
}

const statusConfig = {
  processing:         { label: 'Processing',       color: '#F59E0B' },
  shipped:            { label: 'Shipped',          color: '#2563EB' },
  'out-for-delivery': { label: 'Out for delivery', color: '#3B82F6' },
  delivered:          { label: 'Delivered',        color: '#10B981' },
  cancelled:          { label: 'Cancelled',        color: '#EF4444' }
}

// Tracking timeline
const steps = computed(() => {
  const status = order.value.status
  const all = [
    { id: 'processing',        label: 'Order confirmed',       icon: Clock,     desc: 'We received your order' },
    { id: 'shipped',           label: 'Shipped',               icon: Package,   desc: 'Package handed to courier' },
    { id: 'out-for-delivery',  label: 'Out for delivery',      icon: Truck,     desc: 'On the way to you' },
    { id: 'delivered',         label: 'Delivered',             icon: Home,      desc: 'Delivered to your door' }
  ]
  const currentIdx = all.findIndex(s => s.id === status)
  return all.map((s, i) => ({
    ...s,
    state: i < currentIdx ? 'done' : i === currentIdx ? 'current' : 'pending'
  }))
})

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

const formatDateTime = (iso) =>
  new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

const copyTracking = () => {
  if (order.value.trackingNumber && navigator.clipboard) {
    navigator.clipboard.writeText(order.value.trackingNumber)
  }
}
</script>

<template>
  <div class="space-y-6">

    <!-- Header -->
    <div>
      <NuxtLink
        to="/account/orders"
        class="mb-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#64748B] transition hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#EDF1F7]"
      >
        <ChevronRight class="h-3.5 w-3.5 rotate-180" />
        Back to orders
      </NuxtLink>

      <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h1 class="text-[24px] font-bold tracking-[-0.02em] tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
              {{ order.id }}
            </h1>
            <span
              class="rounded-full px-2.5 py-1 text-[12px] font-medium"
              :style="{
                backgroundColor: statusConfig[order.status].color + '15',
                color: statusConfig[order.status].color
              }"
            >
              {{ statusConfig[order.status].label }}
            </span>
          </div>
          <p class="mt-1.5 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
            Placed on {{ formatDate(order.date) }}
          </p>
        </div>
      </div>
    </div>

    <!-- ===== Tracking timeline ===== -->
    <div class="rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#2E3548] dark:bg-[#121621]">

      <div class="mb-5 flex items-center justify-between">
        <h2 class="text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
          Order tracking
        </h2>
        <div
          v-if="order.trackingNumber"
          class="flex items-center gap-1.5 rounded-lg bg-[#F3F4F6] px-2.5 py-1 dark:bg-[#1B202E]"
        >
          <span class="text-[11px] text-[#64748B] dark:text-[#94A3B8]">Tracking</span>
          <span class="text-[12px] font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
            {{ order.trackingNumber }}
          </span>
          <button
            type="button"
            @click="copyTracking"
            class="rounded-md p-1 text-[#94A3B8] transition hover:bg-[#E5E7EB] hover:text-[#0F172A] dark:text-[#64748B] dark:hover:bg-[#2E3548] dark:hover:text-[#EDF1F7]"
            aria-label="Copy tracking number"
          >
            <Copy class="h-3 w-3" />
          </button>
        </div>
      </div>

      <!-- Steps -->
      <div class="relative">
        <!-- Vertical line (desktop) -->
        <div class="absolute left-4 top-5 bottom-5 w-px bg-[#E5E7EB] dark:bg-[#2E3548]" />

        <ul class="space-y-6">
          <li
            v-for="(step, i) in steps"
            :key="step.id"
            class="relative flex items-start gap-4"
          >
            <!-- Circle -->
            <div
              class="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-4 ring-white dark:ring-[#121621]"
              :class="step.state === 'done'
                ? 'bg-[#10B981] text-white dark:bg-[#34D399] dark:text-[#080B14]'
                : step.state === 'current'
                  ? 'bg-[#2563EB] text-white dark:bg-[#3B82F6]'
                  : 'bg-[#F3F4F6] text-[#94A3B8] dark:bg-[#1B202E] dark:text-[#64748B]'"
            >
              <Check v-if="step.state === 'done'" class="h-4 w-4" stroke-width="3" />
              <component :is="step.icon" v-else class="h-4 w-4" />
            </div>

            <!-- Text -->
            <div class="pt-0.5">
              <p
                class="text-[14px] font-semibold"
                :class="step.state === 'pending'
                  ? 'text-[#94A3B8] dark:text-[#64748B]'
                  : 'text-[#0F172A] dark:text-[#EDF1F7]'"
              >
                {{ step.label }}
              </p>
              <p class="mt-0.5 text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                {{ step.desc }}
              </p>
              <p
                v-if="step.state !== 'pending' && i <= 1"
                class="mt-1 text-[11px] text-[#94A3B8] dark:text-[#64748B]"
              >
                {{ formatDateTime(order.date) }}
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- ===== Two-column: Items + Address ===== -->
    <div class="grid gap-6 lg:grid-cols-[1fr_340px]">

      <!-- Items -->
      <div class="rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#2E3548] dark:bg-[#121621]">
        <h2 class="mb-4 text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
          Items ({{ order.items.reduce((s, i) => s + i.quantity, 0) }})
        </h2>

        <ul class="divide-y divide-[#F3F4F6] dark:divide-[#1B202E]">
          <li
            v-for="item in order.items"
            :key="`${item.id}-${item.color}-${item.size}`"
            class="flex gap-4 py-4 first:pt-0 last:pb-0"
          >
            <NuxtLink
              :to="`/product/${item.id}`"
              class="block h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] dark:border-[#2E3548] dark:bg-[#1B202E]"
            >
              <img :src="item.image" :alt="item.name" class="h-full w-full object-contain p-1.5" />
            </NuxtLink>

            <div class="min-w-0 flex-1">
              <NuxtLink
                :to="`/product/${item.id}`"
                class="line-clamp-2 text-[14px] font-medium text-[#0F172A] transition hover:text-[#2563EB] dark:text-[#EDF1F7] dark:hover:text-[#60A5FA]"
              >
                {{ item.name }}
              </NuxtLink>
              <p class="mt-1 text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                Qty {{ item.quantity }}
                <template v-if="item.color"> · {{ item.color }}</template>
                <template v-if="item.size"> · Size {{ item.size }}</template>
              </p>
            </div>

            <div class="text-right">
              <p class="text-[14px] font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                {{ formatPrice(item.price * item.quantity) }}
              </p>
              <p v-if="item.quantity > 1" class="text-[11px] tabular-nums text-[#94A3B8] dark:text-[#64748B]">
                {{ formatPrice(item.price) }} each
              </p>
            </div>
          </li>
        </ul>

        <!-- Totals -->
        <div class="mt-6 space-y-2 border-t border-[#F3F4F6] pt-5 dark:border-[#1B202E]">
          <div class="flex items-center justify-between text-[13px]">
            <span class="text-[#64748B] dark:text-[#94A3B8]">Subtotal</span>
            <span class="font-medium tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
              {{ formatPrice(order.subtotal) }}
            </span>
          </div>
          <div class="flex items-center justify-between text-[13px]">
            <span class="text-[#64748B] dark:text-[#94A3B8]">Shipping</span>
            <span class="font-medium tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
              {{ order.shipping === 0 ? 'Free' : formatPrice(order.shipping) }}
            </span>
          </div>
          <div class="flex items-center justify-between text-[13px]">
            <span class="text-[#64748B] dark:text-[#94A3B8]">Tax</span>
            <span class="font-medium tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
              {{ formatPrice(order.tax) }}
            </span>
          </div>
          <div class="flex items-center justify-between border-t border-[#F3F4F6] pt-3 dark:border-[#1B202E]">
            <span class="text-[15px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">Total</span>
            <span class="text-[17px] font-bold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
              {{ formatPrice(order.total) }}
            </span>
          </div>
        </div>
      </div>

      <!-- Address + Payment -->
      <div class="space-y-4">

        <!-- Shipping address -->
        <div class="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]">
          <div class="mb-3 flex items-center gap-2">
            <MapPin class="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
            <h3 class="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B]">
              Shipping address
            </h3>
          </div>
          <div class="space-y-0.5 text-[13px] text-[#475569] dark:text-[#94A3B8]">
            <p class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              {{ order.address.firstName }} {{ order.address.lastName }}
            </p>
            <p>{{ order.address.address }}</p>
            <p>{{ order.address.city }}, {{ order.address.state }} {{ order.address.postalCode }}</p>
            <p>{{ order.address.country }}</p>
            <p v-if="order.address.phone" class="pt-1">{{ order.address.phone }}</p>
          </div>
        </div>

        <!-- Payment -->
        <div class="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]">
          <div class="mb-3 flex items-center gap-2">
            <CreditCard class="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
            <h3 class="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B]">
              Payment
            </h3>
          </div>
          <p class="text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
            {{ order.paymentMethod }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>