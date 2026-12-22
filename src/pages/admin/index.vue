<script setup>
import { computed, onMounted } from 'vue'
import {
  Package, ShoppingBag, Users, Tag, TrendingUp, DollarSign,
  ChevronRight, Clock,
} from 'lucide-vue-next'
import { useOrdersStore } from '@/stores/orders'
import { useOrdersActions } from '@/composables/actions/orders'
import { useProductsStore } from '@/stores/products'
import { useProductsActions } from '@/composables/actions/products'
import { useCategoriesStore } from '@/stores/categories'
import { useCategoriesActions } from '@/composables/actions/categories'
import { useCurrency } from '@/composables/utils/useCurrency'

definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const orders = useOrdersStore()
const ordersActions = useOrdersActions()
const products = useProductsStore()
const productsActions = useProductsActions()
const categories = useCategoriesStore()
const categoriesActions = useCategoriesActions()
const { formatPrice } = useCurrency()

onMounted(async () => {
  await Promise.all([
    ordersActions.fetchAllOrders(),
    productsActions.fetchProducts({ limit: 100 }),
    categoriesActions.fetchCategories(),
  ])
})

// ─── Stats ─────────────────────────────────────────────
const totalRevenue = computed(() =>
  orders.orders
    .filter((o) => o.paymentStatus === 'paid')
    .reduce((s, o) => s + o.total, 0)
)

const paidOrders = computed(() =>
  orders.orders.filter((o) => o.paymentStatus === 'paid').length
)

const pendingOrders = computed(() =>
  orders.orders.filter((o) => o.status === 'processing').length
)

const deliveredOrders = computed(() =>
  orders.orders.filter((o) => o.status === 'delivered').length
)

const stats = computed(() => [
  {
    label: 'Total revenue',
    value: formatPrice(totalRevenue.value),
    icon: DollarSign,
    color: '#10B981',
    hint: `${paidOrders.value} paid orders`,
  },
  {
    label: 'Total orders',
    value: orders.count,
    icon: ShoppingBag,
    color: '#2563EB',
    hint: `${pendingOrders.value} pending`,
  },
  {
    label: 'Products',
    value: products.pagination.total,
    icon: Package,
    color: '#8B5CF6',
    hint: `${categories.count} categories`,
  },
  {
    label: 'Delivered',
    value: deliveredOrders.value,
    icon: TrendingUp,
    color: '#F59E0B',
    hint: 'Completed orders',
  },
])

const recentOrders = computed(() => orders.orders.slice(0, 5))

const statusConfig = {
  processing:         { label: 'Processing',       color: '#F59E0B' },
  shipped:            { label: 'Shipped',          color: '#2563EB' },
  'out-for-delivery': { label: 'Out for delivery', color: '#3B82F6' },
  delivered:          { label: 'Delivered',        color: '#10B981' },
  cancelled:          { label: 'Cancelled',        color: '#EF4444' },
}

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
</script>

<template>
  <div class="w-full min-h-[calc(100dvh-3.5rem)] overflow-auto px-4 pt-10 sm:px-6 lg:px-8   pb-44">
    <div class="mx-auto max-w-[1400px] ">

      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-[28px] font-bold tracking-[-0.02em] text-[#0F172A]">
          Admin dashboard
        </h1>
        <p class="mt-1 text-[14px] text-[#64748B]">
          Overview of your marketplace
        </p>
      </div>

      <!-- Stats grid -->
      <div class="mb-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-5"
        >
          <div
            class="absolute right-3 top-3 h-2 w-2 rounded-full"
            :style="{ backgroundColor: stat.color }"
          />

          <div
            class="mb-3 flex h-11 w-11 items-center justify-center rounded-xl"
            :style="{ backgroundColor: stat.color + '15', color: stat.color }"
          >
            <component :is="stat.icon" class="h-5 w-5" />
          </div>

          <p class="text-[24px] font-bold leading-none tracking-[-0.02em] tabular-nums text-[#0F172A]">
            {{ stat.value }}
          </p>
          <p class="mt-2 text-[12px] font-medium text-[#64748B]">
            {{ stat.label }}
          </p>
          <p class="mt-0.5 text-[11px] text-[#94A3B8]">
            {{ stat.hint }}
          </p>
        </div>
      </div>

      <!-- Two-column -->
      <div class="grid gap-6 lg:grid-cols-[1fr_320px]">

        <!-- Recent orders -->
        <div class="rounded-2xl border border-[#E5E7EB] bg-white">
          <div class="flex items-center justify-between border-b border-[#F3F4F6] p-5">
            <div>
              <h2 class="text-[15px] font-semibold text-[#0F172A]">
                Recent orders
              </h2>
              <p class="mt-0.5 text-[12px] text-[#94A3B8]">
                Latest 5 orders
              </p>
            </div>
            <NuxtLink
              to="/admin/orders"
              class="group inline-flex items-center gap-1 text-[13px] font-medium text-[#2563EB] hover:text-[#1D4ED8]"
            >
              View all
              <ChevronRight class="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </NuxtLink>
          </div>

          <div
            v-if="orders.loading && orders.isEmpty"
            class="space-y-3 p-5"
          >
            <div v-for="i in 3" :key="i" class="flex animate-pulse items-center gap-3">
              <div class="h-11 w-11 rounded-lg bg-[#E5E7EB]" />
              <div class="flex-1 space-y-1.5">
                <div class="h-3 w-1/3 rounded bg-[#E5E7EB]" />
                <div class="h-2.5 w-2/5 rounded bg-[#E5E7EB]" />
              </div>
            </div>
          </div>

          <div
            v-else-if="recentOrders.length === 0"
            class="p-8 text-center text-[13px] text-[#94A3B8]"
          >
            No orders yet
          </div>

          <ul v-else class="divide-y divide-[#F3F4F6]">
            <li v-for="order in recentOrders" :key="order.id">
              <NuxtLink
                :to="`/admin/orders?search=${order.orderNumber || order.id}`"
                class="group flex items-center gap-3 p-4 transition hover:bg-[#F8FAFC]"
              >
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-2">
                    <p class="truncate text-[14px] font-semibold tabular-nums text-[#0F172A]">
                      {{ order.orderNumber || order.id }}
                    </p>
                    <span
                      class="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold"
                      :style="{
                        backgroundColor: (statusConfig[order.status]?.color || '#64748B') + '15',
                        color: statusConfig[order.status]?.color || '#64748B',
                      }"
                    >
                      {{ statusConfig[order.status]?.label || order.status }}
                    </span>
                  </div>
                  <p class="mt-0.5 text-[12px] text-[#94A3B8]">
                    {{ order.email }} · {{ formatDate(order.date) }}
                  </p>
                </div>

                <p class="text-[14px] font-semibold tabular-nums text-[#0F172A]">
                  {{ formatPrice(order.total) }}
                </p>
                <ChevronRight class="h-4 w-4 text-[#94A3B8] transition group-hover:translate-x-0.5" />
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Quick links -->
        <div class="space-y-3">
          <NuxtLink
            to="/admin/products"
            class="group flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 transition hover:border-[#2563EB]/30"
          >
            <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-[#8B5CF6]/10 text-[#8B5CF6]">
              <Package class="h-5 w-5" />
            </div>
            <div class="min-w-0 flex-1">
              <p class="text-[14px] font-semibold text-[#0F172A]">
                Manage products
              </p>
              <p class="text-[12px] text-[#64748B]">
                Add, edit, or remove products
              </p>
            </div>
            <ChevronRight class="h-4 w-4 text-[#94A3B8]" />
          </NuxtLink>

          <NuxtLink
            to="/admin/orders"
            class="group flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 transition hover:border-[#2563EB]/30"
          >
            <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
              <ShoppingBag class="h-5 w-5" />
            </div>
            <div class="min-w-0 flex-1">
              <p class="text-[14px] font-semibold text-[#0F172A]">
                Manage orders
              </p>
              <p class="text-[12px] text-[#64748B]">
                Update status, view details
              </p>
            </div>
            <ChevronRight class="h-4 w-4 text-[#94A3B8]" />
          </NuxtLink>

          <NuxtLink
            to="/admin/users"
            class="group flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 transition hover:border-[#2563EB]/30"
          >
            <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-[#10B981]/10 text-[#10B981]">
              <Users class="h-5 w-5" />
            </div>
            <div class="min-w-0 flex-1">
              <p class="text-[14px] font-semibold text-[#0F172A]">
                Manage users
              </p>
              <p class="text-[12px] text-[#64748B]">
                View users, stats
              </p>
            </div>
            <ChevronRight class="h-4 w-4 text-[#94A3B8]" />
          </NuxtLink>

          <NuxtLink
            to="/admin/categories"
            class="group flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 transition hover:border-[#2563EB]/30"
          >
            <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F59E0B]/10 text-[#F59E0B]">
              <Tag class="h-5 w-5" />
            </div>
            <div class="min-w-0 flex-1">
              <p class="text-[14px] font-semibold text-[#0F172A]">
                Manage categories
              </p>
              <p class="text-[12px] text-[#64748B]">
                Add, edit, or remove categories
              </p>
            </div>
            <ChevronRight class="h-4 w-4 text-[#94A3B8]" />
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>