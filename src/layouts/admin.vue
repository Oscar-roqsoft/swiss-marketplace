<template>
    <div class="min-h-screen overflow-hidden bg-[#F7F8FA]">
  
      <!-- Sidebar (desktop) -->
      <aside class="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-64 lg:flex-col border-r border-[#E5E7EB] bg-white">
        <!-- Logo -->
        <div class="flex h-16 shrink-0 items-center gap-2.5 border-b border-[#E5E7EB] px-5">
          <NuxtLink to="/" class="flex items-center gap-2">
            <span class="text-xl font-extrabold tracking-tight text-[#2563EB]">
              e<span class="text-[#0F172A]">.</span>mox
            </span>
          </NuxtLink>
          <span class="ml-auto rounded-md bg-[#FEF3C7] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#B45309]">
            Admin
          </span>
        </div>
  
        <!-- Nav -->
        <nav class="flex-1 space-y-0.5 overflow-y-auto p-3">
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] font-medium transition"
            :class="isActive(link.to)
              ? 'bg-[#2563EB]/10 text-[#2563EB]'
              : 'text-[#475569] hover:bg-[#F3F4F6] hover:text-[#0F172A]'"
          >
            <component :is="link.icon" class="h-4 w-4 shrink-0" />
            {{ link.label }}
          </NuxtLink>
        </nav>
  
        <!-- Footer: back to store + sign out -->
        <div class="border-t border-[#E5E7EB] p-3 space-y-0.5">
          <NuxtLink
            to="/"
            class="flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-medium text-[#64748B] transition hover:bg-[#F3F4F6] hover:text-[#0F172A]"
          >
            <ArrowLeft class="h-4 w-4" />
            Back to store
          </NuxtLink>
  
          <button
            type="button"
            @click="handleLogout"
            :disabled="loggingOut"
            class="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-[#EF4444] transition hover:bg-[#EF4444]/5 hover:text-[#DC2626] disabled:cursor-wait disabled:opacity-60"
          >
            <LogOut class="h-4 w-4" />
            {{ loggingOut ? 'Signing out…' : 'Sign out' }}
          </button>
        </div>
      </aside>
  
      <!-- Mobile topbar -->
      <div class="fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between border-b border-[#E5E7EB] bg-white px-4 lg:hidden">
        <NuxtLink to="/admin" class="flex items-center gap-2">
          <span class="text-lg font-extrabold tracking-tight text-[#2563EB]">
            e<span class="text-[#0F172A]">.</span>mox
          </span>
          <span class="rounded-md bg-[#FEF3C7] px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#B45309]">
            Admin
          </span>
        </NuxtLink>
        <button
          @click="mobileMenu = true"
          aria-label="Open menu"
          class="rounded-lg p-2 text-[#475569] hover:bg-[#F3F4F6]"
        >
          <MenuIcon class="h-5 w-5" />
        </button>
      </div>
  
      <!-- Main content -->
      <main class="min-w-0 overflow-y-auto pt-14 lg:ml-64 lg:pt-0">
        <slot />
      </main>
  
      <!-- Mobile drawer -->
      <Transition name="drawer">
        <div
          v-if="mobileMenu"
          class="fixed inset-0 z-[100] lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            class="absolute inset-0 bg-black/50 backdrop-blur-sm"
            @click="mobileMenu = false"
          />
          <Transition name="panel" appear>
            <div
              v-if="mobileMenu"
              class="absolute left-0 top-0 flex h-full w-72 flex-col bg-white shadow-2xl"
            >
              <!-- Header -->
              <div class="flex h-16 shrink-0 items-center justify-between border-b border-[#E5E7EB] px-4">
                <span class="text-lg font-extrabold text-[#2563EB]">
                  e<span class="text-[#0F172A]">.</span>mox
                </span>
                <button
                  @click="mobileMenu = false"
                  aria-label="Close"
                  class="rounded-lg p-2 text-[#475569]"
                >
                  <X class="h-5 w-5" />
                </button>
              </div>
  
              <!-- Nav -->
              <nav class="flex-1 space-y-0.5 overflow-y-auto p-3">
                <NuxtLink
                  v-for="link in links"
                  :key="link.to"
                  :to="link.to"
                  @click="mobileMenu = false"
                  class="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] font-medium transition"
                  :class="isActive(link.to)
                    ? 'bg-[#2563EB]/10 text-[#2563EB]'
                    : 'text-[#475569] hover:bg-[#F3F4F6]'"
                >
                  <component :is="link.icon" class="h-4 w-4" />
                  {{ link.label }}
                </NuxtLink>
              </nav>
  
              <!-- Footer: back to store + sign out -->
              <div class="shrink-0 border-t border-[#E5E7EB] p-3 space-y-0.5">
                <NuxtLink
                  to="/"
                  @click="mobileMenu = false"
                  class="flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-medium text-[#64748B] transition hover:bg-[#F3F4F6] hover:text-[#0F172A]"
                >
                  <ArrowLeft class="h-4 w-4" />
                  Back to store
                </NuxtLink>
  
                <button
                  type="button"
                  @click="handleLogout"
                  :disabled="loggingOut"
                  class="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-[#EF4444] transition hover:bg-[#EF4444]/5 hover:text-[#DC2626] disabled:cursor-wait disabled:opacity-60"
                >
                  <LogOut class="h-4 w-4" />
                  {{ loggingOut ? 'Signing out…' : 'Sign out' }}
                </button>
              </div>
            </div>
          </Transition>
        </div>
      </Transition>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import {
    LayoutDashboard, Package, ShoppingBag, Users, Tag,
    ArrowLeft, LogOut, Menu as MenuIcon, X,
  } from 'lucide-vue-next'
  import { useRoute } from 'vue-router'
  
  // ─── Explicit imports ──────────────────────────────────
  import { useAuthStore } from '@/stores/auth'
  import { useAuthActions } from '@/composables/actions/auth'
  
  const route = useRoute()
  const auth = useAuthStore()
  const authActions = useAuthActions()
  
  const mobileMenu = ref(false)
  const loggingOut = ref(false)
  
  const links = [
    { to: '/admin',            label: 'Overview',   icon: LayoutDashboard },
    { to: '/admin/products',   label: 'Products',   icon: Package },
    { to: '/admin/orders',     label: 'Orders',     icon: ShoppingBag },
    { to: '/admin/users',      label: 'Users',      icon: Users },
    { to: '/admin/categories', label: 'Categories', icon: Tag },
  ]
  
  const isActive = (path) => {
    if (path === '/admin') return route.path === '/admin'
    return route.path.startsWith(path)
  }
  
  const handleLogout = async () => {
    if (loggingOut.value) return
    loggingOut.value = true
  
    // Close mobile drawer if open
    mobileMenu.value = false
  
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
  
  <style scoped>
  .drawer-enter-active, .drawer-leave-active { transition: none; }
  .panel-enter-active { transition: transform 0.35s cubic-bezier(0.32, 0.72, 0, 1); }
  .panel-leave-active { transition: transform 0.25s cubic-bezier(0.4, 0, 1, 1); }
  .panel-enter-from, .panel-leave-to { transform: translate3d(-100%, 0, 0); }
  </style>