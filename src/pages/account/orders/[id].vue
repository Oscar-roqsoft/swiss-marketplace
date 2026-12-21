<script setup>
import { ref, computed, onMounted } from 'vue'
import {
  Package, Truck, Check, Home, ChevronRight, MapPin, CreditCard,
  Clock, Copy, X, AlertCircle, RotateCcw,
} from 'lucide-vue-next'

// ─── Explicit imports ──────────────────────────────────
import { useRoute } from 'vue-router'
import { useOrdersStore } from '@/stores/orders'
import { useOrdersActions } from '@/composables/actions/orders'
import { useNotify } from '@/composables/useNotify'
import {useCurrency} from '@/composables/utils/useCurrency'

definePageMeta({
  layout: 'account',
  middleware: 'auth',
})

const route = useRoute()
const orders = useOrdersStore()
const ordersActions = useOrdersActions()
const notify = useNotify()
const { formatPrice } = useCurrency()

const loading = ref(true)
const cancelling = ref(false)
const showCancelModal = ref(false)

onMounted(async () => {
  await ordersActions.fetchOrder(String(route.params.id))
  loading.value = false
})

const order = computed(() => orders.current)

const statusConfig  = {
  processing:         { label: 'Processing',       color: '#F59E0B' },
  shipped:            { label: 'Shipped',          color: '#2563EB' },
  'out-for-delivery': { label: 'Out for delivery', color: '#3B82F6' },
  delivered:          { label: 'Delivered',        color: '#10B981' },
  cancelled:          { label: 'Cancelled',        color: '#EF4444' },
}

const steps = computed(() => {
  if (!order.value) return []
  const status = order.value.status
  const all = [
    { id: 'processing',       label: 'Order confirmed',  icon: Clock,   desc: 'We received your order' },
    { id: 'shipped',          label: 'Shipped',          icon: Package, desc: 'Package handed to courier' },
    { id: 'out-for-delivery', label: 'Out for delivery', icon: Truck,   desc: 'On the way to you' },
    { id: 'delivered',        label: 'Delivered',        icon: Home,    desc: 'Delivered to your door' },
  ]
  const currentIdx = all.findIndex((s) => s.id === status)
  return all.map((s, i) => ({
    ...s,
    state: i < currentIdx ? 'done' : i === currentIdx ? 'current' : 'pending',
  }))
})

const canCancel = computed(
  () =>
    order.value &&
    order.value.status === 'processing' &&
    order.value.paymentStatus === 'paid'
)

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

const formatDateTime = (iso) =>
  new Date(iso).toLocaleString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  })

const copyTracking = async () => {
  if (order.value?.trackingNumber && navigator.clipboard) {
    await navigator.clipboard.writeText(order.value.trackingNumber)
    notify.success('Tracking number copied')
  }
}

const cancelOrder = async () => {
  if (!order.value) return
  cancelling.value = true
  try {
    await ordersActions.cancel(order.value.id)
    showCancelModal.value = false
    // Refresh order
    await ordersActions.fetchOrder(order.value.id, { force: true })
  } finally {
    cancelling.value = false
  }
}
</script>

<template>
  <div class="space-y-6">

    <!-- Loading -->
    <div v-if="loading" class="animate-pulse space-y-6">
      <div class="h-4 w-24 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
      <div class="h-8 w-48 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
      <div class="rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#2E3548] dark:bg-[#121621]">
        <div class="h-6 w-32 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
        <div class="mt-4 space-y-3">
          <div class="h-8 w-full rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
          <div class="h-8 w-full rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
        </div>
      </div>
    </div>

    <!-- Not found -->
    <div v-else-if="!order" class="flex flex-col items-center justify-center py-20 text-center">
      <Package class="h-12 w-12 text-[#94A3B8] dark:text-[#64748B]" />
      <p class="mt-4 text-[16px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
        Order not found
      </p>
      <NuxtLink
        to="/account/orders"
        class="mt-4 text-[13px] font-semibold text-[#2563EB] dark:text-[#60A5FA]"
      >
        Back to orders
      </NuxtLink>
    </div>

    <!-- Content -->
    <div v-else>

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
                {{ order.orderNumber || order.id }}
              </h1>
              <span
                class="rounded-full px-2.5 py-1 text-[12px] font-medium"
                :style="{
                  backgroundColor: (statusConfig[order.status]?.color || '#64748B') + '15',
                  color: statusConfig[order.status]?.color || '#64748B',
                }"
              >
                {{ statusConfig[order.status]?.label || order.status }}
              </span>
            </div>
            <p class="mt-1.5 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
              Placed on {{ formatDate(order.date) }}
            </p>
          </div>

          <!-- Cancel button -->
          <button
            v-if="canCancel"
            type="button"
            @click="showCancelModal = true"
            class="inline-flex h-9 w-fit items-center gap-1.5 rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/5 px-3 text-[12px] font-semibold text-[#EF4444] transition hover:bg-[#EF4444]/10 dark:border-[#F87171]/30 dark:bg-[#F87171]/10 dark:text-[#F87171] dark:hover:bg-[#F87171]/20"
          >
            <RotateCcw class="h-3.5 w-3.5" />
            Cancel order
          </button>
        </div>
      </div>

      <!-- Tracking timeline -->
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
              aria-label="Copy tracking number"
              class="rounded-md p-1 text-[#94A3B8] transition hover:bg-[#E5E7EB] hover:text-[#0F172A] dark:text-[#64748B] dark:hover:bg-[#2E3548] dark:hover:text-[#EDF1F7]"
            >
              <Copy class="h-3 w-3" />
            </button>
          </div>
        </div>

        <div class="relative">
          <div class="absolute left-4 top-5 bottom-5 w-px bg-[#E5E7EB] dark:bg-[#2E3548]" />

          <ul class="space-y-6">
            <li
              v-for="(step, i) in steps"
              :key="step.id"
              class="relative flex items-start gap-4"
            >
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

      <!-- Two-column: Items + Address -->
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
            <div v-if="order.discount > 0" class="flex items-center justify-between text-[13px]">
              <span class="text-[#10B981] dark:text-[#34D399]">Discount</span>
              <span class="font-semibold tabular-nums text-[#10B981] dark:text-[#34D399]">
                −{{ formatPrice(order.discount) }}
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
                {{ order.address?.firstName }} {{ order.address?.lastName }}
              </p>
              <p>{{ order.address?.address }}</p>
              <p>
                {{ order.address?.city }}, {{ order.address?.state }} {{ order.address?.postalCode }}
              </p>
              <p>{{ order.address?.country }}</p>
              <p v-if="order.address?.phone" class="pt-1">{{ order.address.phone }}</p>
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
            <p
              v-if="order.paidAt"
              class="mt-1 text-[12px] text-[#64748B] dark:text-[#94A3B8]"
            >
              Paid on {{ formatDate(order.paidAt) }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Cancel modal -->
    <Transition name="modal">
      <div
        v-if="showCancelModal"
        class="fixed inset-0 z-[100] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
      >
        <div
          class="absolute inset-0 bg-black/50 backdrop-blur-sm dark:bg-black/70"
          @click="showCancelModal = false"
        />

        <div class="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-[#121621]">
          <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#EF4444]/10 text-[#EF4444] dark:bg-[#F87171]/15 dark:text-[#F87171]">
            <AlertCircle class="h-6 w-6" />
          </div>

          <h2 class="text-[17px] font-bold text-[#0F172A] dark:text-[#EDF1F7]">
            Cancel this order?
          </h2>
          <p class="mt-2 text-[13px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
            Your order will be cancelled and the full amount
            <strong class="text-[#0F172A] dark:text-[#EDF1F7]">{{ formatPrice(order?.total || 0) }}</strong>
            will be refunded to your wallet immediately.
          </p>

          <div class="mt-6 flex justify-end gap-2">
            <button
              type="button"
              @click="showCancelModal = false"
              :disabled="cancelling"
              class="inline-flex h-10 items-center rounded-lg border border-[#E5E7EB] bg-white px-4 text-[13px] font-semibold text-[#0F172A] transition hover:border-[#94A3B8] disabled:opacity-50 dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
            >
              Keep order
            </button>
            <button
              type="button"
              @click="cancelOrder"
              :disabled="cancelling"
              class="inline-flex h-10 items-center gap-2 rounded-lg bg-[#EF4444] px-4 text-[13px] font-semibold text-white transition hover:bg-[#DC2626] active:scale-[0.98] disabled:opacity-70 dark:bg-[#F87171] dark:hover:bg-[#EF4444]"
            >
              {{ cancelling ? 'Cancelling…' : 'Yes, cancel' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>