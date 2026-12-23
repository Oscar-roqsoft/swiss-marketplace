<template>
    <div class="space-y-3">
  
      <!-- ===== User card ===== -->
      <div class="relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white dark:border-[#2E3548] dark:bg-[#121621]">
        <!-- Gradient strip -->
        <div class="h-16 bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA] dark:from-[#1E3A8A] dark:via-[#2563EB] dark:to-[#3B82F6]" />
  
        <div class="p-4">
          <!-- Avatar (overlaps strip) -->
          <div class="-mt-10 mb-3 flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-[#2563EB] text-lg font-bold text-white dark:border-[#121621] dark:bg-[#3B82F6]">
            {{ initials }}
          </div>
  
          <p class="truncate text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
            {{ auth.user?.name || 'Guest' }}
          </p>
          <p class="truncate text-[12px] text-[#94A3B8] dark:text-[#64748B]">
            {{ auth.user?.email || '' }}
          </p>
  
          <!-- Mini stats -->
          <div class="mt-4 grid grid-cols-2 gap-2">
            <div class="rounded-lg bg-[#F3F4F6] px-2.5 py-2 dark:bg-[#1B202E]">
              <p class="text-[16px] font-bold leading-none tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                {{ orders.count }}
              </p>
              <p class="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                Orders
              </p>
            </div>
            <div class="rounded-lg bg-[#F3F4F6] px-2.5 py-2 dark:bg-[#1B202E]">
              <p class="text-[16px] font-bold leading-none tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                {{ wishlist.count }}
              </p>
              <p class="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                Saved
              </p>
            </div>
          </div>
        </div>
      </div>
  
      <!-- ===== Wallet balance card ===== -->
      <NuxtLink
        to="/account/wallet"
        @click="$emit('navigate')"
        class="group block overflow-hidden rounded-2xl border border-[#DBEAFE] bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE]/60 p-4 ring-1 ring-[#BFDBFE] transition hover:border-[#2563EB]/50 hover:shadow-md dark:border-[#1E3A8A]/50 dark:from-[#1E3A8A]/30 dark:to-[#1E3A8A]/10 dark:ring-[#3B82F6]/20 dark:hover:border-[#3B82F6]/50"
      >
        <div class="flex items-center justify-between gap-3">
  
          <!-- Left: icon + balance -->
          <div class="flex min-w-0 items-center gap-3">
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-sm dark:bg-[#3B82F6]">
              <Wallet class="h-[18px] w-[18px]" />
            </div>
            <div class="min-w-0">
              <p class="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#2563EB] dark:text-[#60A5FA]">
                Wallet balance
              </p>
              <p class="mt-0.5 truncate text-[18px] font-bold leading-none tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                {{ formatPrice(wallet.balance) }}
              </p>
            </div>
          </div>
  
          <!-- Right: arrow -->
          <ChevronRight class="h-4 w-4 shrink-0 text-[#2563EB] transition group-hover:translate-x-0.5 dark:text-[#60A5FA]" />
        </div>
  
        <!-- Quick action hint -->
        <div class="mt-3 flex items-center gap-1.5 border-t border-[#BFDBFE]/60 pt-3 dark:border-[#3B82F6]/20">
          <Plus class="h-3 w-3 text-[#2563EB] dark:text-[#60A5FA]" />
          <p class="text-[11px] font-medium text-[#475569] dark:text-[#94A3B8]">
            Add money or view transactions
          </p>
        </div>
      </NuxtLink>
  
      <!-- ===== Primary nav ===== -->
      <nav class="rounded-2xl border border-[#E5E7EB] bg-white p-2 dark:border-[#2E3548] dark:bg-[#121621]">
        <p class="px-3 pb-1.5 pt-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#94A3B8] dark:text-[#64748B]">
          Menu
        </p>
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          @click="$emit('navigate')"
          class="group flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] font-medium transition"
          :class="isActive(link.to)
            ? 'bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]'
            : 'text-[#475569] hover:bg-[#F3F4F6] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]'"
        >
          <component :is="link.icon" class="h-4 w-4 shrink-0" />
          <span class="flex-1 truncate">{{ link.label }}</span>
          <span
            v-if="link.badge"
            class="rounded-full bg-[#F3F4F6] px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-[#64748B] dark:bg-[#1B202E] dark:text-[#94A3B8]"
          >
            {{ link.badge }}
          </span>
        </NuxtLink>
      </nav>
  
      <!-- ===== Support card ===== -->
      <div class="rounded-2xl border border-[#E5E7EB] bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE]/60 p-4 ring-1 ring-[#BFDBFE] dark:border-[#2E3548] dark:from-[#1E3A8A]/30 dark:to-[#1E3A8A]/10 dark:ring-[#3B82F6]/20">
        <div class="mb-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#DBEAFE] text-[#2563EB] dark:bg-[#3B82F6]/20 dark:text-[#60A5FA]">
          <Headphones class="h-4 w-4" />
        </div>
        <p class="text-[13px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
          Need help?
        </p>
        <p class="mt-0.5 text-[12px] leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          Our team is available 24/7 to assist you.
        </p>
        <NuxtLink
          to="/contact"
          class="mt-2.5 inline-flex items-center gap-1 text-[12px] font-semibold text-[#2563EB] transition hover:gap-2 dark:text-[#60A5FA]"
        >
          Contact support <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
  
      <!-- ===== Sign out ===== -->
      <button
        type="button"
        @click="handleLogout"
        class="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-[13px] font-medium text-[#EF4444] transition hover:border-[#EF4444]/30 hover:bg-[#EF4444]/5 dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#F87171] dark:hover:border-[#F87171]/30 dark:hover:bg-[#F87171]/10"
      >
        <LogOut class="h-4 w-4" />
        Sign out
      </button>
    </div>
  </template>
  
  <script setup>
  import { computed } from 'vue'
  import {
    LayoutDashboard, Package, UserRound, LogOut, Headphones, MapPin,
    Wallet, ChevronRight, Plus
  } from 'lucide-vue-next'
  import { useAddressesStore } from '@/stores/addresses'
  import { useOrdersStore } from '@/stores/orders'
  import { useWishlistStore } from '@/stores/wishlist'
  import { useWalletStore } from '@/stores/wallet'
  import {useCurrency} from '@/composables/utils/useCurrency'
   import { useAuthActions } from '@/composables/actions/auth'
  
  defineEmits(['navigate'])
  
  const route = useRoute()
  const auth = useAuthStore()
  const authActions = useAuthActions()
  const addresses = useAddressesStore()
  const orders = useOrdersStore()
  const wishlist = useWishlistStore()
  const wallet = useWalletStore()
  const loggingOut = ref(false)
  
  // formatPrice is auto-imported from useCurrency composable
  const { formatPrice } = useCurrency()
  
  const initials = computed(() => {
    const name = (auth.user?.name || 'Guest').trim()
    if (!name) return 'G'
    return name.split(' ').filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase()
  })
  
  const links = computed(() => [
    { to: '/account',            label: 'Overview',   icon: LayoutDashboard },
    { to: '/account/orders',     label: 'Orders',     icon: Package,  badge: orders.count || undefined },
    { to: '/account/addresses',  label: 'Addresses',  icon: MapPin,   badge: addresses.count || undefined },
    { to: '/account/profile',    label: 'Profile',    icon: UserRound }
  ])
  
  const isActive = (path) => {
    if (path === '/account') return route.path === '/account'
    return route.path.startsWith(path)
  }
  
  const handleLogout = async () => {
    if (loggingOut.value) return
    loggingOut.value = true
  
    // Close mobile drawer if open
  
    try {
      await authActions.logout()
      // authActions.logout() calls navigateTo('/') internally
      // so the page will redirect — no manual navigateTo needed
    } catch (e) {
      console.error('Logout error:', e)
      loggingOut.value = false
    }
  }
  </script>