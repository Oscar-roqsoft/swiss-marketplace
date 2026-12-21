<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import {
  Package, ChevronRight, Search, X, ArrowRight, SlidersHorizontal,
} from 'lucide-vue-next'

// ─── Explicit imports ──────────────────────────────────
import { useOrdersStore } from '@/stores/orders'
import { useOrdersActions } from '@/composables/actions/orders'
import {useCurrency} from '@/composables/utils/useCurrency'

definePageMeta({
  layout: 'account',
  middleware: 'auth',
})

const orders = useOrdersStore()
const ordersActions = useOrdersActions()
const { formatPrice } = useCurrency()

// ─── Local state ───────────────────────────────────────
const search = ref('')
const filterStatus = ref('all')

// ─── Fetch on mount ────────────────────────────────────
onMounted(async () => {
  await ordersActions.fetchMyOrders()
})

// Re-fetch when status filter changes
watch(filterStatus, async (status) => {
  const query = status === 'all' ? {} : { status }
  await ordersActions.fetchMyOrders(query, { force: true })
})

// ─── Filters ───────────────────────────────────────────
const filters = [
  { id: 'all',        label: 'All' },
  { id: 'processing', label: 'Processing' },
  { id: 'shipped',    label: 'Shipped' },
  { id: 'delivered',  label: 'Delivered' },
  { id: 'cancelled',  label: 'Cancelled' },
]

const statusConfig = {
  processing:         { label: 'Processing',       color: '#F59E0B' },
  shipped:            { label: 'Shipped',          color: '#2563EB' },
  'out-for-delivery': { label: 'Out for delivery', color: '#3B82F6' },
  delivered:          { label: 'Delivered',        color: '#10B981' },
  cancelled:          { label: 'Cancelled',        color: '#EF4444' },
}

// ─── Client-side search filter ─────────────────────────
const filtered = computed(() => {
  let list = orders.orders
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    list = list.filter(
      (o) =>
        (o.orderNumber || o.id).toLowerCase().includes(q) ||
        o.items.some((i) => i.name.toLowerCase().includes(q))
    )
  }
  return list
})

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
</script>

<template>
  <div>

    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-[24px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
        My orders
      </h1>
      <p class="mt-1 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
        <span class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">{{ filtered.length }}</span>
        {{ filtered.length === 1 ? 'order' : 'orders' }}
        <template v-if="search || filterStatus !== 'all'">
          · {{ filterStatus === 'all' ? 'all statuses' : filterStatus.replace('-', ' ') }}
        </template>
      </p>
    </div>

    <!-- Toolbar -->
    <div class="mb-4 space-y-3">
      <div class="relative">
        <Search class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
        <input
          v-model="search"
          type="search"
          placeholder="Search orders by ID or product…"
          class="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white pl-10 pr-10 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15"
        />
        <button
          v-if="search"
          type="button"
          @click="search = ''"
          class="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#94A3B8] transition hover:bg-[#F3F4F6] dark:text-[#64748B] dark:hover:bg-[#1B202E]"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B]">
          <SlidersHorizontal class="h-3 w-3" />
          Filter
        </span>
        <button
          v-for="f in filters"
          :key="f.id"
          type="button"
          @click="filterStatus = f.id"
          class="rounded-full px-3.5 py-1.5 text-[13px] font-medium transition"
          :class="filterStatus === f.id
            ? 'bg-[#2563EB] text-white dark:bg-[#3B82F6]'
            : 'bg-[#F3F4F6] text-[#475569] hover:bg-[#E5E7EB] dark:bg-[#1B202E] dark:text-[#94A3B8] dark:hover:bg-[#2E3548]'"
        >
          {{ f.label }}
        </button>
      </div>
    </div>

    <!-- Loading skeleton -->
    <div v-if="orders.loading && orders.isEmpty" class="space-y-3">
      <div
        v-for="i in 3"
        :key="i"
        class="animate-pulse rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]"
      >
        <div class="flex items-center justify-between">
          <div class="space-y-2">
            <div class="h-3 w-32 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
            <div class="h-2.5 w-24 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
          </div>
          <div class="h-6 w-20 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
        </div>
      </div>
    </div>

    <!-- Empty -->
    <div
      v-else-if="filtered.length === 0"
      class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-16 text-center dark:border-[#2E3548] dark:bg-[#121621]"
    >
      <div class="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F3F4F6] dark:bg-[#1B202E]">
        <Package class="h-7 w-7 text-[#94A3B8] dark:text-[#64748B]" />
      </div>
      <p class="text-[15px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
        {{ search || filterStatus !== 'all' ? 'No matching orders' : 'No orders yet' }}
      </p>
      <p class="mt-1 max-w-sm text-[13px] text-[#64748B] dark:text-[#94A3B8]">
        {{ search || filterStatus !== 'all'
          ? 'Try adjusting your search or filters'
          : 'Place your first order to see it here'
        }}
      </p>
      <button
        v-if="search || filterStatus !== 'all'"
        type="button"
        @click="search = ''; filterStatus = 'all'"
        class="mt-5 inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 text-[13px] font-medium text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
      >
        Clear filters
      </button>
      <NuxtLink
        v-else
        to="/shop"
        class="mt-5 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
      >
        Start shopping
        <ArrowRight class="h-3.5 w-3.5" />
      </NuxtLink>
    </div>

    <!-- Orders list -->
    <div v-else class="max-h-[calc(100vh-360px)] overflow-y-auto scrollbar-thin">
      <div class="space-y-3 pb-4">
        <NuxtLink
          v-for="order in filtered"
          :key="order.id"
          :to="`/account/orders/${order.id}`"
          class="group block rounded-2xl border border-[#E5E7EB] bg-white p-5 transition hover:border-[#CBD5E1] hover:shadow-sm dark:border-[#2E3548] dark:bg-[#121621] dark:hover:border-[#475569]"
        >
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <p class="text-[15px] font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                  {{ order.orderNumber || order.id }}
                </p>
                <span
                  class="rounded-full px-2 py-0.5 text-[11px] font-semibold"
                  :style="{
                    backgroundColor: (statusConfig[order.status]?.color || '#64748B') + '15',
                    color: statusConfig[order.status]?.color || '#64748B',
                  }"
                >
                  {{ statusConfig[order.status]?.label || order.status }}
                </span>
              </div>
              <p class="mt-1 text-[12px] text-[#94A3B8] dark:text-[#64748B]">
                Ordered {{ formatDate(order.date) }}
              </p>
            </div>

            <div class="flex items-center gap-2">
              <p class="text-[16px] font-bold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                {{ formatPrice(order.total) }}
              </p>
              <ChevronRight class="h-4 w-4 text-[#94A3B8] transition group-hover:translate-x-0.5 dark:text-[#64748B]" />
            </div>
          </div>

          <div class="my-4 h-px bg-[#F3F4F6] dark:bg-[#1B202E]" />

          <div class="flex items-center gap-3">
            <div class="flex -space-x-2 shrink-0">
              <div
                v-for="item in order.items.slice(0, 3)"
                :key="`${item.id}-${item.color}-${item.size}`"
                class="h-11 w-11 overflow-hidden rounded-lg border-2 border-white bg-[#F8FAFC] dark:border-[#121621] dark:bg-[#1B202E]"
              >
                <img :src="item.image" :alt="item.name" class="h-full w-full object-contain p-1" />
              </div>
              <div
                v-if="order.items.length > 3"
                class="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-white bg-[#F3F4F6] text-[11px] font-semibold text-[#475569] dark:border-[#121621] dark:bg-[#1B202E] dark:text-[#94A3B8]"
              >
                +{{ order.items.length - 3 }}
              </div>
            </div>

            <div class="min-w-0 flex-1">
              <p class="line-clamp-1 text-[13px] font-medium text-[#0F172A] dark:text-[#EDF1F7]">
                {{ order.items[0]?.name }}
                <template v-if="order.items.length > 1">
                  <span class="font-normal text-[#94A3B8] dark:text-[#64748B]">
                    + {{ order.items.length - 1 }} more
                  </span>
                </template>
              </p>
              <p class="mt-0.5 text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                {{ order.items.reduce((s, i) => s + i.quantity, 0) }}
                {{ order.items.reduce((s, i) => s + i.quantity, 0) === 1 ? 'item' : 'items' }}
              </p>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scrollbar-thin {
  scrollbar-width: thin;
  scrollbar-color: #E5E7EB transparent;
}
.scrollbar-thin::-webkit-scrollbar { width: 6px; }
.scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
.scrollbar-thin::-webkit-scrollbar-thumb { background: #E5E7EB; border-radius: 3px; }
:global(.dark) .scrollbar-thin { scrollbar-color: #2E3548 transparent; }
:global(.dark) .scrollbar-thin::-webkit-scrollbar-thumb { background: #2E3548; }
</style>