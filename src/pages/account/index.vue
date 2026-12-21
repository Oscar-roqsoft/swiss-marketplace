<script setup>
import { computed, onMounted } from 'vue'
import {
  Package, Truck, Check, ChevronRight, ShoppingBag,
  Heart, ArrowRight, Wallet, UserRound, MapPin,
} from 'lucide-vue-next'

// ─── Explicit imports ──────────────────────────────────
import { useAuthStore } from '@/stores/auth'
import { useOrdersStore } from '@/stores/orders'
import { useOrdersActions } from '@/composables/actions/orders'
import { useWishlistStore } from '@/stores/wishlist'
import { useWishlistActions } from '@/composables/actions/wishlist'
import { useWalletStore } from '@/stores/wallet'
import { useWalletActions } from '@/composables/actions/wallet'
import {useCurrency} from '@/composables/utils/useCurrency'

definePageMeta({
  layout: 'account',
  middleware: 'auth',
})

const auth = useAuthStore()
const orders = useOrdersStore()
const ordersActions = useOrdersActions()
const wishlist = useWishlistStore()
const wishlistActions = useWishlistActions()
const wallet = useWalletStore()
const walletActions = useWalletActions()
const { formatPrice } = useCurrency()

// ─── Fetch everything on mount (cache-aware) ───────────
onMounted(async () => {
  await Promise.all([
    ordersActions.fetchMyOrders(),
    walletActions.fetchWallet(),
    wishlistActions.fetchWishlist(),
  ]).catch(() => {})
})

// ─── Computed ──────────────────────────────────────────
const recentOrders = computed(() => orders.orders.slice(0, 5))

const stats = computed(() => [
  {
    label: 'Total orders',
    value: orders.count,
    icon: Package,
    trend: 'All time',
    color: '#2563EB',
  },
  {
    label: 'In transit',
    value: orders.orders.filter((o) =>
      ['shipped', 'out-for-delivery'].includes(o.status)
    ).length,
    icon: Truck,
    trend: 'On the way',
    color: '#F59E0B',
  },
  {
    label: 'Delivered',
    value: orders.orders.filter((o) => o.status === 'delivered').length,
    icon: Check,
    trend: 'Completed',
    color: '#10B981',
  },
  {
    label: 'Wallet balance',
    value: wallet.balance,
    icon: Wallet,
    trend: 'Available',
    color: '#8B5CF6',
    isCurrency: true,
  },
])

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

const statusConfig = {
  processing:         { label: 'Processing',       color: '#F59E0B' },
  shipped:            { label: 'Shipped',          color: '#2563EB' },
  'out-for-delivery': { label: 'Out for delivery', color: '#3B82F6' },
  delivered:          { label: 'Delivered',        color: '#10B981' },
  cancelled:          { label: 'Cancelled',        color: '#EF4444' },
}
</script>

<template>
  <div class="space-y-6">

    <!-- Greeting + CTA -->
    <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-[26px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
          Hello, {{ auth.user?.name?.split(' ')[0] || 'there' }}
        </h1>
        <p class="mt-1 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
          Here's what's happening with your account
        </p>
      </div>

      <NuxtLink
        to="/shop"
        class="inline-flex h-10 w-fit items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
      >
        Continue shopping
        <ArrowRight class="h-4 w-4" />
      </NuxtLink>
    </div>

    <!-- Stats grid -->
    <div class="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="group relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-4 transition hover:border-[#CBD5E1] dark:border-[#2E3548] dark:bg-[#121621] dark:hover:border-[#475569]"
      >
        <div
          class="absolute right-3 top-3 h-2 w-2 rounded-full"
          :style="{ backgroundColor: stat.color }"
        />

        <div
          class="mb-3 flex h-10 w-10 items-center justify-center rounded-xl"
          :style="{ backgroundColor: stat.color + '15', color: stat.color }"
        >
          <component :is="stat.icon" class="h-[18px] w-[18px]" />
        </div>

        <p
          class="font-bold leading-none tracking-[-0.02em] tabular-nums text-[#0F172A] dark:text-[#EDF1F7]"
          :class="stat.isCurrency ? 'text-[18px] sm:text-[22px]' : 'text-[24px]'"
        >
          {{ stat.isCurrency ? formatPrice(stat.value) : stat.value }}
        </p>

        <p class="mt-1.5 text-[12px] font-medium text-[#64748B] dark:text-[#94A3B8]">
          {{ stat.label }}
        </p>
        <p class="mt-0.5 text-[11px] text-[#94A3B8] dark:text-[#64748B]">
          {{ stat.trend }}
        </p>
      </div>
    </div>

    <!-- Two-column layout -->
    <div class="grid gap-6 lg:grid-cols-[1fr_320px]">

      <!-- Recent orders -->
      <div class="rounded-2xl border border-[#E5E7EB] bg-white dark:border-[#2E3548] dark:bg-[#121621]">

        <div class="flex items-center justify-between border-b border-[#F3F4F6] p-5 dark:border-[#1B202E]">
          <div>
            <h2 class="text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
              Recent orders
            </h2>
            <p class="mt-0.5 text-[12px] text-[#94A3B8] dark:text-[#64748B]">
              Your last {{ recentOrders.length }} order{{ recentOrders.length === 1 ? '' : 's' }}
            </p>
          </div>
          <NuxtLink
            to="/account/orders"
            class="group inline-flex items-center gap-1 text-[13px] font-medium text-[#2563EB] transition hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#3B82F6]"
          >
            View all
            <ChevronRight class="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </NuxtLink>
        </div>

        <!-- Loading -->
        <div v-if="orders.loading && orders.isEmpty" class="space-y-3 p-5">
          <div v-for="i in 3" :key="i" class="flex animate-pulse items-center gap-3">
            <div class="h-11 w-11 rounded-lg bg-[#E5E7EB] dark:bg-[#1B202E]" />
            <div class="flex-1 space-y-1.5">
              <div class="h-3 w-1/3 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
              <div class="h-2.5 w-2/5 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
            </div>
          </div>
        </div>

        <!-- Empty -->
        <div
          v-else-if="orders.isEmpty"
          class="flex flex-col items-center justify-center px-6 py-12 text-center"
        >
          <div class="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F3F4F6] dark:bg-[#1B202E]">
            <ShoppingBag class="h-6 w-6 text-[#94A3B8] dark:text-[#64748B]" />
          </div>
          <p class="text-[14px] font-medium text-[#0F172A] dark:text-[#EDF1F7]">
            No orders yet
          </p>
          <p class="mt-1 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
            When you place an order, it'll appear here
          </p>
          <NuxtLink
            to="/shop"
            class="mt-5 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
          >
            Start shopping
            <ArrowRight class="h-3.5 w-3.5" />
          </NuxtLink>
        </div>

        <!-- List -->
        <div v-else class="max-h-[420px] overflow-y-auto scrollbar-thin">
          <ul class="divide-y divide-[#F3F4F6] dark:divide-[#1B202E]">
            <li v-for="order in recentOrders" :key="order.id">
              <NuxtLink
                :to="`/account/orders/${order.id}`"
                class="group flex items-center gap-3 p-4 transition hover:bg-[#F8FAFC] dark:hover:bg-[#1B202E]"
              >
                <!-- Thumbnails -->
                <div class="flex -space-x-3 shrink-0">
                  <div
                    v-for="item in order.items.slice(0, 2)"
                    :key="`${item.id}-${item.color}-${item.size}`"
                    class="h-11 w-11 overflow-hidden rounded-lg border-2 border-white bg-[#F8FAFC] dark:border-[#121621] dark:bg-[#1B202E]"
                  >
                    <img :src="item.image" :alt="item.name" class="h-full w-full object-contain p-1" />
                  </div>
                  <div
                    v-if="order.items.length > 2"
                    class="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-white bg-[#F3F4F6] text-[11px] font-semibold text-[#475569] dark:border-[#121621] dark:bg-[#1B202E] dark:text-[#94A3B8]"
                  >
                    +{{ order.items.length - 2 }}
                  </div>
                </div>

                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-2">
                    <p class="truncate text-[14px] font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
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
                  <p class="mt-0.5 truncate text-[12px] text-[#94A3B8] dark:text-[#64748B]">
                    {{ formatDate(order.date) }} ·
                    {{ order.items.reduce((s, i) => s + i.quantity, 0) }}
                    {{ order.items.reduce((s, i) => s + i.quantity, 0) === 1 ? 'item' : 'items' }}
                  </p>
                </div>

                <div class="flex shrink-0 items-center gap-2">
                  <p class="text-[14px] font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                    {{ formatPrice(order.total) }}
                  </p>
                  <ChevronRight class="h-4 w-4 text-[#94A3B8] transition group-hover:translate-x-0.5 dark:text-[#64748B]" />
                </div>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <!-- Right column: quick actions -->
      <div class="space-y-4">

        <!-- Wallet card -->
        <NuxtLink
          to="/account/wallet"
          class="group block overflow-hidden rounded-2xl border border-[#DBEAFE] bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE]/60 p-5 ring-1 ring-[#BFDBFE] transition hover:border-[#2563EB]/50 hover:shadow-md dark:border-[#1E3A8A]/50 dark:from-[#1E3A8A]/30 dark:to-[#1E3A8A]/10 dark:ring-[#3B82F6]/20 dark:hover:border-[#3B82F6]/50"
        >
          <div class="flex items-start justify-between">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-sm dark:bg-[#3B82F6]">
              <Wallet class="h-[18px] w-[18px]" />
            </div>
            <ChevronRight class="h-4 w-4 text-[#2563EB] transition group-hover:translate-x-0.5 dark:text-[#60A5FA]" />
          </div>
          <p class="mt-4 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#2563EB] dark:text-[#60A5FA]">
            Wallet balance
          </p>
          <p class="mt-1 text-[22px] font-bold leading-none tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
            {{ formatPrice(wallet.balance) }}
          </p>
          <p class="mt-2 text-[12px] text-[#64748B] dark:text-[#94A3B8]">
            Tap to add money or view transactions
          </p>
        </NuxtLink>

        <!-- Wishlist summary -->
        <NuxtLink
          to="/wishlist"
          class="group block overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-5 transition hover:border-[#EF4444]/30 dark:border-[#2E3548] dark:bg-[#121621] dark:hover:border-[#F87171]/40"
        >
          <div class="flex items-start justify-between">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EF4444]/10 text-[#EF4444] dark:bg-[#F87171]/15 dark:text-[#F87171]">
              <Heart class="h-[18px] w-[18px]" />
            </div>
            <ChevronRight class="h-4 w-4 text-[#94A3B8] transition group-hover:translate-x-0.5 dark:text-[#64748B]" />
          </div>
          <p class="mt-4 text-[24px] font-bold leading-none tracking-[-0.02em] tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
            {{ wishlist.count }}
          </p>
          <p class="mt-1 text-[13px] font-medium text-[#64748B] dark:text-[#94A3B8]">
            {{ wishlist.count === 1 ? 'Saved item' : 'Saved items' }}
          </p>
          <p class="mt-2 text-[12px] text-[#94A3B8] dark:text-[#64748B]">
            View your wishlist
          </p>
        </NuxtLink>

        <!-- Profile shortcut -->
        <NuxtLink
          to="/account/profile"
          class="group block rounded-2xl border border-[#E5E7EB] bg-white p-5 transition hover:border-[#2563EB]/30 dark:border-[#2E3548] dark:bg-[#121621] dark:hover:border-[#3B82F6]/40"
        >
          <div class="flex items-start justify-between">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
              <UserRound class="h-[18px] w-[18px]" />
            </div>
            <ChevronRight class="h-4 w-4 text-[#94A3B8] transition group-hover:translate-x-0.5 dark:text-[#64748B]" />
          </div>
          <p class="mt-4 text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
            Profile settings
          </p>
          <p class="mt-0.5 text-[12px] text-[#94A3B8] dark:text-[#64748B]">
            Update name, email, and password
          </p>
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
.scrollbar-thin::-webkit-scrollbar-thumb:hover { background: #CBD5E1; }
:global(.dark) .scrollbar-thin { scrollbar-color: #2E3548 transparent; }
:global(.dark) .scrollbar-thin::-webkit-scrollbar-thumb { background: #2E3548; }
:global(.dark) .scrollbar-thin::-webkit-scrollbar-thumb:hover { background: #475569; }
</style>