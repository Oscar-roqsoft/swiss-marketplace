<script setup>
import { ref, computed, onMounted } from 'vue'
import {
  Search, Package, Truck, Check, MapPin, Clock, ChevronRight,
  AlertCircle, ArrowRight, Copy, Mail, Home, ShoppingBag,
} from 'lucide-vue-next'

// ─── Explicit imports ──────────────────────────────────
import { useRoute } from 'vue-router'
import { useOrdersStore } from '@/stores/orders'
import { useOrdersActions } from '@/composables/actions/orders'
import { useAuthStore } from '@/stores/auth'
import { useNotify } from '@/composables/useNotify'
import {useCurrency} from '@/composables/utils/useCurrency'

const route = useRoute()
const auth = useAuthStore()
const orders = useOrdersStore()
const ordersActions = useOrdersActions()
const notify = useNotify()
const { formatPrice } = useCurrency()

// ─── State ─────────────────────────────────────────────
const orderId = ref('')
const searched = ref(false)
const foundOrder = ref(null)
const searching = ref(false)

// Auto-search if ?id= passed in URL
onMounted(async () => {
  const q = route.query.id
  if (q) {
    orderId.value = String(q)
    await trackOrder()
  } else if (auth.token) {
    // Load user's orders (for recent hint)
    await ordersActions.fetchMyOrders().catch(() => {})
  }
})

// ─── Status config ─────────────────────────────────────
const statusConfig = {
  processing:         { label: 'Processing',       color: '#F59E0B', desc: 'We received your order and are preparing it' },
  shipped:            { label: 'Shipped',          color: '#2563EB', desc: 'Your package is on its way' },
  'out-for-delivery': { label: 'Out for delivery', color: '#3B82F6', desc: 'Arriving today' },
  delivered:          { label: 'Delivered',        color: '#10B981', desc: 'Delivered to your address' },
  cancelled:          { label: 'Cancelled',        color: '#EF4444', desc: 'This order was cancelled' },
}

// ─── Tracking steps ────────────────────────────────────
const steps = computed(() => {
  if (!foundOrder.value) return []
  const status = foundOrder.value.status
  const all = [
    { id: 'processing',       label: 'Order confirmed',  icon: Check,     desc: 'We received your order' },
    { id: 'shipped',          label: 'Shipped',          icon: Package,   desc: 'Package handed to courier' },
    { id: 'out-for-delivery', label: 'Out for delivery', icon: Truck,     desc: 'On the way to you' },
    { id: 'delivered',        label: 'Delivered',        icon: Home,      desc: 'Delivered to your door' },
  ]
  const currentIdx = all.findIndex((s) => s.id === status)
  return all.map((s, i) => ({
    ...s,
    state: i < currentIdx ? 'done' : i === currentIdx ? 'current' : 'pending',
  }))
})

// ─── Search handler ────────────────────────────────────
const trackOrder = async () => {
  const id = orderId.value.trim().toUpperCase()
  if (!id) return
  searched.value = true
  foundOrder.value = null
  searching.value = true

  try {
    // First try the store (cached)
    let found = orders.getById(id) || orders.orders.find((o) => (o.orderNumber || o.id).toUpperCase() === id)

    // If not in store and logged in, fetch from API
    if (!found && auth.token) {
      await ordersActions.fetchOrder(id).catch(() => {})
      found = orders.current
    }

    foundOrder.value = found || null
  } finally {
    searching.value = false
  }
}

const reset = () => {
  orderId.value = ''
  searched.value = false
  foundOrder.value = null
}

// ─── Helpers ───────────────────────────────────────────
const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

const copyTracking = async () => {
  if (foundOrder.value?.trackingNumber && navigator.clipboard) {
    await navigator.clipboard.writeText(foundOrder.value.trackingNumber)
    notify.success('Tracking number copied')
  }
}

// ─── Recent orders hint ────────────────────────────────
const recentOrderIds = computed(() =>
  orders.orders.slice(0, 3).map((o) => o.orderNumber || o.id)
)

const fillOrderId = (id) => {
  orderId.value = id
  trackOrder()
}
</script>

<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-10 sm:px-6 lg:px-10 lg:py-14 dark:bg-[#080B14]">
    <div class="mx-auto max-w-3xl">

      <!-- Breadcrumb -->
      <nav class="mb-8 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
        <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
        <ChevronRight class="h-3.5 w-3.5" />
        <span class="text-[#0F172A] dark:text-[#EDF1F7]">Track order</span>
      </nav>

      <!-- Header -->
      <div class="mb-8 text-center">
        <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB] dark:from-[#1E3A8A]/30 dark:to-[#1E3A8A]/10 dark:text-[#60A5FA]">
          <Truck class="h-8 w-8" />
        </div>

        <h1 class="text-[28px] font-bold tracking-[-0.02em] text-[#0F172A] sm:text-[32px] dark:text-[#EDF1F7]">
          Track your order
        </h1>
        <p class="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          Enter your order ID to see real-time tracking information
        </p>
      </div>

      <!-- Search form -->
      <form
        @submit.prevent="trackOrder"
        class="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm dark:border-[#2E3548] dark:bg-[#121621]"
      >
        <div class="flex flex-col gap-2.5 sm:flex-row">
          <div class="relative flex-1">
            <Search class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
            <input
              v-model="orderId"
              type="text"
              placeholder="e.g. EMX-482917"
              aria-label="Order ID"
              :disabled="searching"
              class="h-12 w-full rounded-lg border border-[#E5E7EB] bg-white pl-10 pr-3.5 text-[14px] font-medium tabular-nums text-[#0F172A] outline-none transition placeholder:font-normal placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10 disabled:opacity-60 dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15"
            />
          </div>

          <button
            type="submit"
            :disabled="searching"
            class="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] disabled:opacity-70 dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
          >
            <Search class="h-4 w-4" />
            {{ searching ? 'Searching…' : 'Track' }}
          </button>
        </div>

        <!-- Recent orders hint -->
        <div v-if="recentOrderIds.length > 0 && !searched" class="mt-3 flex flex-wrap items-center gap-2">
          <span class="text-[12px] text-[#94A3B8] dark:text-[#64748B]">
            Your recent orders:
          </span>
          <button
            v-for="id in recentOrderIds"
            :key="id"
            type="button"
            @click="fillOrderId(id)"
            class="rounded-md bg-[#F3F4F6] px-2 py-1 text-[11px] font-semibold tabular-nums text-[#475569] transition hover:bg-[#E5E7EB] hover:text-[#0F172A] dark:bg-[#1B202E] dark:text-[#94A3B8] dark:hover:bg-[#2E3548] dark:hover:text-[#EDF1F7]"
          >
            {{ id }}
          </button>
        </div>
      </form>

      <!-- Not found -->
      <Transition
        enter-active-class="transition duration-300"
        enter-from-class="opacity-0 translate-y-2"
      >
        <div
          v-if="searched && !foundOrder && !searching"
          class="mt-6 rounded-2xl border border-[#EF4444]/30 bg-[#EF4444]/5 p-6 dark:border-[#F87171]/30 dark:bg-[#F87171]/10"
        >
          <div class="flex items-start gap-3">
            <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EF4444]/15 text-[#EF4444] dark:bg-[#F87171]/20 dark:text-[#F87171]">
              <AlertCircle class="h-5 w-5" />
            </div>
            <div class="min-w-0 flex-1">
              <h3 class="text-[15px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                Order not found
              </h3>
              <p class="mt-1 text-[13px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                We couldn't find an order with ID
                <span class="font-semibold tabular-nums">"{{ orderId }}"</span>.
                Check for typos or make sure you're using the correct order ID from your confirmation email.
              </p>

              <div class="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  @click="reset"
                  class="inline-flex h-8 items-center rounded-md border border-[#E5E7EB] bg-white px-3 text-[12px] font-medium text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
                >
                  Try again
                </button>
                <NuxtLink
                  to="/contact"
                  class="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3 text-[12px] font-medium text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
                >
                  <Mail class="h-3 w-3" />
                  Contact support
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </Transition>

      <!-- Found -->
      <Transition
        enter-active-class="transition duration-300"
        enter-from-class="opacity-0 translate-y-2"
      >
        <div v-if="foundOrder" class="mt-6 space-y-5">

          <!-- Summary card -->
          <div class="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white dark:border-[#2E3548] dark:bg-[#121621]">

            <div class="flex flex-col gap-4 border-b border-[#F3F4F6] p-5 dark:border-[#1B202E] sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <h2 class="text-[18px] font-bold tracking-[-0.01em] tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                    {{ foundOrder.orderNumber || foundOrder.id }}
                  </h2>
                  <span
                    class="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    :style="{
                      backgroundColor: (statusConfig[foundOrder.status]?.color || '#64748B') + '15',
                      color: statusConfig[foundOrder.status]?.color || '#64748B',
                    }"
                  >
                    {{ statusConfig[foundOrder.status]?.label || foundOrder.status }}
                  </span>
                </div>
                <p class="mt-1.5 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                  {{ statusConfig[foundOrder.status]?.desc }}
                </p>
                <p class="mt-0.5 text-[12px] text-[#94A3B8] dark:text-[#64748B]">
                  Placed on {{ formatDate(foundOrder.date) }}
                </p>
              </div>

              <div v-if="foundOrder.trackingNumber" class="shrink-0">
                <p class="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B]">
                  Tracking number
                </p>
                <div class="flex items-center gap-1.5 rounded-lg bg-[#F3F4F6] px-2.5 py-1.5 dark:bg-[#1B202E]">
                  <span class="text-[13px] font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                    {{ foundOrder.trackingNumber }}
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
            </div>

            <!-- Timeline -->
            <div class="p-6">
              <h3 class="mb-5 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B]">
                Tracking timeline
              </h3>

              <!-- Horizontal (desktop) -->
              <div class="hidden sm:block">
                <div class="relative flex items-start justify-between">
                  <div class="absolute left-8 right-8 top-4 h-0.5 bg-[#E5E7EB] dark:bg-[#2E3548]" />

                  <div
                    class="absolute left-8 top-4 h-0.5 bg-[#2563EB] transition-all duration-500 dark:bg-[#3B82F6]"
                    :style="{
                      width: steps.filter((s) => s.state === 'done').length === 0
                        ? '0'
                        : `calc(${(steps.filter((s) => s.state === 'done').length + 0.5) / (steps.length - 1) * 100}% - 32px)`,
                    }"
                  />

                  <div
                    v-for="step in steps"
                    :key="step.id"
                    class="relative z-10 flex flex-1 flex-col items-center"
                  >
                    <div
                      class="flex h-8 w-8 items-center justify-center rounded-full ring-4 ring-white transition-all dark:ring-[#121621]"
                      :class="step.state === 'done'
                        ? 'bg-[#10B981] text-white dark:bg-[#34D399] dark:text-[#080B14]'
                        : step.state === 'current'
                          ? 'bg-[#2563EB] text-white ring-[#2563EB]/20 dark:bg-[#3B82F6] dark:ring-[#3B82F6]/20'
                          : 'bg-[#F3F4F6] text-[#94A3B8] dark:bg-[#1B202E] dark:text-[#64748B]'"
                    >
                      <Check v-if="step.state === 'done'" class="h-4 w-4" stroke-width="3" />
                      <component :is="step.icon" v-else class="h-4 w-4" />
                    </div>
                    <p
                      class="mt-2 text-center text-[12px] font-semibold"
                      :class="step.state === 'pending'
                        ? 'text-[#94A3B8] dark:text-[#64748B]'
                        : 'text-[#0F172A] dark:text-[#EDF1F7]'"
                    >
                      {{ step.label }}
                    </p>
                    <p class="mt-0.5 text-center text-[11px] text-[#94A3B8] dark:text-[#64748B]">
                      {{ step.desc }}
                    </p>
                  </div>
                </div>
              </div>

              <!-- Vertical (mobile) -->
              <div class="sm:hidden">
                <div class="relative">
                  <div class="absolute left-4 top-5 bottom-5 w-px bg-[#E5E7EB] dark:bg-[#2E3548]" />
                  <ul class="space-y-5">
                    <li
                      v-for="step in steps"
                      :key="step.id"
                      class="relative flex items-start gap-3"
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
                      <div class="pt-1">
                        <p
                          class="text-[13px] font-semibold"
                          :class="step.state === 'pending'
                            ? 'text-[#94A3B8] dark:text-[#64748B]'
                            : 'text-[#0F172A] dark:text-[#EDF1F7]'"
                        >
                          {{ step.label }}
                        </p>
                        <p class="mt-0.5 text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                          {{ step.desc }}
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <!-- Delivery details -->
          <div class="grid gap-4 sm:grid-cols-2">
            <!-- Address -->
            <div class="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]">
              <div class="mb-3 flex items-center gap-2">
                <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
                  <MapPin class="h-4 w-4" />
                </div>
                <h3 class="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B]">
                  Delivery address
                </h3>
              </div>
              <div class="space-y-0.5 text-[13px] text-[#475569] dark:text-[#94A3B8]">
                <p class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  {{ foundOrder.address?.firstName }} {{ foundOrder.address?.lastName }}
                </p>
                <p>{{ foundOrder.address?.address }}</p>
                <p>
                  {{ foundOrder.address?.city }}, {{ foundOrder.address?.state }}
                  {{ foundOrder.address?.postalCode }}
                </p>
                <p>{{ foundOrder.address?.country }}</p>
              </div>
            </div>

            <!-- Items -->
            <div class="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]">
              <div class="mb-3 flex items-center gap-2">
                <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
                  <ShoppingBag class="h-4 w-4" />
                </div>
                <h3 class="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B]">
                  Items ({{ foundOrder.items.reduce((s, i) => s + i.quantity, 0) }})
                </h3>
              </div>

              <ul class="space-y-2.5">
                <li
                  v-for="item in foundOrder.items.slice(0, 3)"
                  :key="`${item.id}-${item.color}-${item.size}`"
                  class="flex items-center gap-2.5"
                >
                  <div class="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] dark:border-[#2E3548] dark:bg-[#1B202E]">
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

              <div class="mt-4 flex items-center justify-between border-t border-[#F3F4F6] pt-3 dark:border-[#1B202E]">
                <span class="text-[13px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  Total
                </span>
                <span class="text-[15px] font-bold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                  {{ formatPrice(foundOrder.total) }}
                </span>
              </div>
            </div>
          </div>

          <!-- Help footer -->
          <div class="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]">
            <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div class="flex items-start gap-3">
                <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/15 text-[#F59E0B] dark:bg-[#FBBF24]/20 dark:text-[#FBBF24]">
                  <Clock class="h-4 w-4" />
                </div>
                <div>
                  <p class="text-[13px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    Need help with this order?
                  </p>
                  <p class="mt-0.5 text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                    Our support team is available 24/7
                  </p>
                </div>
              </div>

              <NuxtLink
                to="/contact"
                class="group inline-flex h-10 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 text-[13px] font-semibold text-[#0F172A] transition hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#EDF1F7] dark:hover:bg-[#EDF1F7] dark:hover:text-[#0F172A]"
              >
                Contact support
                <ArrowRight class="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>