<script setup>
import { ref, computed, onMounted } from 'vue'
import { Search, X, ShoppingBag, ChevronRight } from 'lucide-vue-next'
import { useOrdersStore } from '@/stores/orders'
import { useOrdersActions } from '@/composables/actions/orders'
import { useCurrency } from '@/composables/utils/useCurrency'

definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const orders = useOrdersStore()
const ordersActions = useOrdersActions()
const { formatPrice } = useCurrency()

const search = ref('')
const filterStatus = ref('all')

onMounted(async () => {
  await ordersActions.fetchAllOrders()
})

const filtered = computed(() => {
  let list = orders.orders
  if (filterStatus.value !== 'all') {
    list = list.filter((o) => o.status === filterStatus.value)
  }
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    list = list.filter(
      (o) =>
        (o.orderNumber || o.id).toLowerCase().includes(q) ||
        o.email?.toLowerCase().includes(q)
    )
  }
  return list
})

const statusConfig = {
  processing:         { label: 'Processing',       color: '#F59E0B' },
  shipped:            { label: 'Shipped',          color: '#2563EB' },
  'out-for-delivery': { label: 'Out for delivery', color: '#3B82F6' },
  delivered:          { label: 'Delivered',        color: '#10B981' },
  cancelled:          { label: 'Cancelled',        color: '#EF4444' },
}

const updateStatus = async (order, status) => {
  await ordersActions.updateStatus(order.id, { status })
  await ordersActions.fetchAllOrders()
}

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
</script>

<template>
  <div class="px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
    <div class="mx-auto max-w-[1400px]">

      <div class="mb-6">
        <h1 class="text-[28px] font-bold tracking-[-0.02em] text-[#0F172A]">
          Orders
        </h1>
        <p class="mt-1 text-[14px] text-[#64748B]">
          {{ filtered.length }} {{ filtered.length === 1 ? 'order' : 'orders' }}
        </p>
      </div>

      <div class="mb-4 space-y-3">
        <div class="relative">
          <Search class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
          <input
            v-model="search"
            type="search"
            placeholder="Search by order ID or email…"
            class="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white pl-10 pr-10 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
          />
          <button
            v-if="search"
            @click="search = ''"
            class="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#94A3B8] hover:bg-[#F3F4F6]"
          >
            <X class="h-4 w-4" />
          </button>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="f in [
              { id: 'all',        label: 'All' },
              { id: 'processing', label: 'Processing' },
              { id: 'shipped',    label: 'Shipped' },
              { id: 'delivered',  label: 'Delivered' },
              { id: 'cancelled',  label: 'Cancelled' },
            ]"
            :key="f.id"
            @click="filterStatus = f.id"
            class="rounded-full px-3.5 py-1.5 text-[13px] font-medium transition"
            :class="filterStatus === f.id
              ? 'bg-[#2563EB] text-white'
              : 'bg-[#F3F4F6] text-[#475569] hover:bg-[#E5E7EB]'"
          >
            {{ f.label }}
          </button>
        </div>
      </div>

      <div
        v-if="filtered.length === 0"
        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-16 text-center"
      >
        <ShoppingBag class="h-10 w-10 text-[#94A3B8]" />
        <p class="mt-3 text-[14px] font-medium text-[#0F172A]">
          No orders
        </p>
      </div>

      <div v-else class="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
        <table class="w-full">
          <thead class="border-b border-[#E5E7EB] bg-[#F8FAFC]">
            <tr class="text-left text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              <th class="px-4 py-3">Order</th>
              <th class="px-4 py-3">Customer</th>
              <th class="px-4 py-3">Date</th>
              <th class="px-4 py-3">Total</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-[#F3F4F6]">
            <tr
              v-for="order in filtered"
              :key="order.id"
              class="transition hover:bg-[#F8FAFC]"
            >
              <td class="px-4 py-3">
                <p class="text-[14px] font-semibold tabular-nums text-[#0F172A]">
                  {{ order.orderNumber || order.id }}
                </p>
                <p class="text-[11px] text-[#94A3B8]">
                  {{ order.items?.length || 0 }} items
                </p>
              </td>
              <td class="px-4 py-3 text-[13px] text-[#475569]">
                {{ order.email }}
              </td>
              <td class="px-4 py-3 text-[13px] text-[#475569]">
                {{ formatDate(order.date) }}
              </td>
              <td class="px-4 py-3 text-[14px] font-semibold tabular-nums text-[#0F172A]">
                {{ formatPrice(order.total) }}
              </td>
              <td class="px-4 py-3">
                <select
                  :value="order.status"
                  @change="updateStatus(order, ($event.target).value)"
                  class="rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-[12px] font-semibold transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                  :style="{
                    backgroundColor: (statusConfig[order.status]?.color || '#64748B') + '15',
                    color: statusConfig[order.status]?.color || '#64748B',
                  }"
                >
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="out-for-delivery">Out for delivery</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </td>
              <td class="px-4 py-3 text-right">
                <NuxtLink
                  :to="`/account/orders/${order.orderNumber || order.id}`"
                  target="_blank"
                  class="inline-flex items-center gap-1 text-[12px] font-semibold text-[#2563EB] hover:underline"
                >
                  View
                  <ChevronRight class="h-3 w-3" />
                </NuxtLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>