<template>
    <div class="w-full bg-[#F7F8FA] text-[#0F172A] antialiased dark:bg-[#080B14] dark:text-[#EDF1F7]">
  
      <!-- ============ DESKTOP HEADER ============ -->
      <header
        class="sticky top-0 z-40 hidden border-b border-[#E5E7EB] bg-white/95 backdrop-blur
               dark:border-[#2E3548] dark:bg-[#121621]/95 lg:block"
      >
        <div class="mx-auto max-w-[1600px] px-6 xl:px-10">
  
          <!-- Top row -->
          <div class="flex h-[80px] items-center justify-between gap-8">
  
            <!-- Brand -->
            <NuxtLink to="/" class="shrink-0" aria-label="e.mox home">
              <span class="text-[28px] font-extrabold leading-none tracking-tight text-[#2563EB] dark:text-[#3B82F6]">
                e<span class="text-[#0F172A] dark:text-[#EDF1F7]">.</span>mox
              </span>
            </NuxtLink>
  
            <!-- Search -->
            <form
              @submit.prevent="searchProducts"
              class="group flex max-w-2xl flex-1 items-center rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] px-4
                     transition focus-within:border-[#2563EB] focus-within:bg-white
                     focus-within:ring-4 focus-within:ring-[#2563EB]/10
                     dark:border-[#2E3548] dark:bg-[#1B202E] dark:focus-within:border-[#3B82F6]
                     dark:focus-within:bg-[#121621] dark:focus-within:ring-[#3B82F6]/15"
            >
              <Search
                class="h-[18px] w-[18px] shrink-0 text-[#94A3B8] transition
                       group-focus-within:text-[#2563EB] dark:text-[#64748B] dark:group-focus-within:text-[#3B82F6]"
              />
  
              <input
                v-model="searchQuery"
                type="search"
                placeholder="Search for products, brands and more…"
                class="h-11 w-full bg-transparent px-3 text-sm font-medium text-[#0F172A] outline-none
                       placeholder:font-normal placeholder:text-[#94A3B8]
                       dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]"
              />
  
              <button
                v-if="searchQuery"
                type="button"
                aria-label="Clear search"
                @click="searchQuery = ''"
                class="mr-1 rounded-full p-1 text-[#94A3B8] transition hover:bg-[#E5E7EB] hover:text-[#475569]
                       dark:text-[#64748B] dark:hover:bg-[#2E3548] dark:hover:text-[#94A3B8]"
              >
                <X class="h-4 w-4" />
              </button>
  
              <kbd
                class="hidden items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-1.5 py-0.5
                       text-[10px] font-medium text-[#94A3B8]
                       dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#64748B] xl:flex"
              >
                <span>⌘</span><span>K</span>
              </kbd>
            </form>
  
            <!-- Actions -->
            <div class="flex items-center gap-2">
  
              <UiThemeToggle />
  
              <NuxtLink
                to="/account"
                class="group flex flex-col items-center gap-1 rounded-lg px-3 py-2 text-[#475569] transition
                       hover:bg-[#2563EB]/10 hover:text-[#2563EB]
                       dark:text-[#94A3B8] dark:hover:bg-[#3B82F6]/15 dark:hover:text-[#60A5FA]"
                active-class="!text-[#2563EB] dark:!text-[#60A5FA]"
              >
                <UserRound class="h-5 w-5 transition group-hover:-translate-y-0.5" />
                <span class="text-[11px] font-medium">Account</span>
              </NuxtLink>
  
              <NuxtLink
                to="/wishlist"
                class="group flex flex-col items-center gap-1 rounded-lg px-3 py-2 text-[#475569] transition
                       hover:bg-[#2563EB]/10 hover:text-[#2563EB]
                       dark:text-[#94A3B8] dark:hover:bg-[#3B82F6]/15 dark:hover:text-[#60A5FA]"
                active-class="!text-[#2563EB] dark:!text-[#60A5FA]"
              >
                <Heart class="h-5 w-5 transition group-hover:-translate-y-0.5" />
                <span class="text-[11px] font-medium">Wishlist</span>
              </NuxtLink>
  
              <NuxtLink
                to="/cart"
                class="group relative flex flex-col items-center gap-1 rounded-lg px-3 py-2 text-[#475569] transition
                       hover:bg-[#2563EB]/10 hover:text-[#2563EB]
                       dark:text-[#94A3B8] dark:hover:bg-[#3B82F6]/15 dark:hover:text-[#60A5FA]"
                active-class="!text-[#2563EB] dark:!text-[#60A5FA]"
              >
                <ShoppingCart class="h-5 w-5 transition group-hover:-translate-y-0.5" />
                <span
                  v-if="cartCount > 0"
                  class="absolute -right-0 -top-0 flex h-[18px] min-w-[18px] items-center justify-center
                         rounded-full bg-[#2563EB] px-1 text-[10px] font-bold tabular-nums text-white
                         ring-2 ring-white dark:bg-[#3B82F6] dark:ring-[#121621]"
                >
                  {{ cartCount > 99 ? '99+' : cartCount }}
                </span>
                <span class="text-[11px] font-medium">Cart</span>
              </NuxtLink>
            </div>
          </div>
  
          <!-- Secondary nav -->
          <div class="flex h-12 items-center gap-6 border-t border-[#E5E7EB] dark:border-[#2E3548]">
  
            <NuxtLink
              to="/categories"
              class="flex h-9 items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white
                     shadow-sm transition hover:bg-[#1D4ED8] active:scale-[0.98]
                     dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
            >
              <Menu class="h-4 w-4" />
              Browse Categories
            </NuxtLink>
  
            <nav class="flex h-full items-center gap-1" aria-label="Main navigation">
              <NuxtLink
                v-for="link in mainLinks"
                :key="link.name"
                :to="link.to"
                class="relative flex h-full items-center px-3 text-sm font-medium text-[#475569] transition
                       hover:text-[#2563EB] dark:text-[#94A3B8] dark:hover:text-[#60A5FA]"
                active-class="!text-[#2563EB] !font-semibold
                              after:absolute after:inset-x-3 after:bottom-0
                              after:h-[2px] after:rounded-full after:bg-[#2563EB]
                              dark:!text-[#60A5FA] dark:after:bg-[#3B82F6]"
              >
                {{ link.name }}
              </NuxtLink>
            </nav>
          </div>
        </div>
      </header>
  
      <!-- ============ MOBILE HEADER ============ -->
      <header
        class="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/95 backdrop-blur
               dark:border-[#2E3548] dark:bg-[#121621]/95 lg:hidden"
      >
        <!-- Top row -->
        <div class="flex h-[60px] items-center justify-between px-4">
  
          <NuxtLink to="/" aria-label="e.mox home">
            <span class="text-2xl font-extrabold leading-none tracking-tight text-[#2563EB] dark:text-[#3B82F6]">
              e<span class="text-[#0F172A] dark:text-[#EDF1F7]">.</span>mox
            </span>
          </NuxtLink>
  
          <div class="flex items-center gap-1">
  
            <UiThemeToggle />
  
            <NuxtLink
              to="/account"
              aria-label="Account"
              class="rounded-lg p-2 text-[#475569] transition hover:bg-[#F3F4F6] hover:text-[#0F172A]
                     active:scale-95 dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
            >
              <UserRound class="h-[22px] w-[22px]" />
            </NuxtLink>
  
            <NuxtLink
              to="/cart"
              aria-label="Cart"
              class="relative rounded-lg p-2 text-[#475569] transition hover:bg-[#F3F4F6] hover:text-[#0F172A]
                     active:scale-95 dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
            >
              <ShoppingCart class="h-[22px] w-[22px]" />
              <span
                v-if="cartCount > 0"
                class="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full
                       bg-[#2563EB] px-1 text-[9px] font-bold tabular-nums text-white ring-2 ring-white
                       dark:bg-[#3B82F6] dark:ring-[#121621]"
              >
                {{ cartCount > 99 ? '99+' : cartCount }}
              </span>
            </NuxtLink>
  
            <button
              @click="menuOpen = true"
              aria-label="Open menu"
              :aria-expanded="menuOpen"
              class="rounded-lg p-2 text-[#475569] transition hover:bg-[#F3F4F6] hover:text-[#0F172A]
                     active:scale-95 dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
            >
              <Menu class="h-[22px] w-[22px]" />
            </button>
          </div>
        </div>
  
        <!-- Search -->
        <div class="px-4 pb-3">
          <form
            @submit.prevent="searchProducts"
            class="flex h-11 items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F3F4F6] px-4
                   transition focus-within:border-[#2563EB] focus-within:bg-white
                   dark:border-[#2E3548] dark:bg-[#1B202E] dark:focus-within:border-[#3B82F6] dark:focus-within:bg-[#121621]"
          >
            <Search class="h-[18px] w-[18px] shrink-0 text-[#94A3B8] dark:text-[#64748B]" />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Search products…"
              class="w-full bg-transparent text-sm text-[#0F172A] outline-none placeholder:text-[#94A3B8]
                     dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]"
            />
            <button v-if="searchQuery" type="button" aria-label="Clear" @click="searchQuery = ''">
              <X class="h-4 w-4 text-[#94A3B8] dark:text-[#64748B]" />
            </button>
          </form>
        </div>
  
        <!-- Horizontal categories -->
        <div class="overflow-x-auto border-t border-[#E5E7EB] scrollbar-hide dark:border-[#2E3548]">
          <div class="flex h-12 w-max items-center gap-1 px-3">
            <NuxtLink
              to="/categories"
              class="shrink-0 rounded-lg px-3 py-1.5 text-sm font-bold text-[#0F172A] transition
                     hover:bg-[#F3F4F6] dark:text-[#EDF1F7] dark:hover:bg-[#1B202E]"
            >
              Categories
            </NuxtLink>
  
            <NuxtLink
              v-for="category in categories"
              :key="category.slug"
              :to="`/category/${category.slug}`"
              class="shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium text-[#475569] transition
                     hover:bg-[#2563EB]/10 hover:text-[#2563EB]
                     dark:text-[#94A3B8] dark:hover:bg-[#3B82F6]/15 dark:hover:text-[#60A5FA]"
              active-class="!bg-[#2563EB]/10 !text-[#2563EB] !font-semibold
                            dark:!bg-[#3B82F6]/15 dark:!text-[#60A5FA]"
            >
              {{ category.name }}
            </NuxtLink>
          </div>
        </div>
      </header>
  
      <!-- ============ DESKTOP SIDEBAR ============ -->
      <aside
        class="hidden lg:block fixed left-0 top-[128px] z-30 h-[calc(100vh-128px)] w-[245px] overflow-y-auto
               border-r border-[#E5E7EB] bg-white dark:border-[#2E3548] dark:bg-[#121621]"
      >
        <div class="p-4">
  
          <div class="mb-3 flex items-center justify-between px-2">
            <h3 class="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
              Categories
            </h3>
            <NuxtLink
              to="/categories"
              class="text-xs font-semibold text-[#2563EB] transition hover:underline dark:text-[#3B82F6]"
            >
              View All
            </NuxtLink>
          </div>
  
          <nav class="space-y-0.5" aria-label="Categories">
            <NuxtLink
              v-for="category in categories"
              :key="category.slug"
              :to="`/category/${category.slug}`"
              class="group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium
                     text-[#475569] transition hover:bg-[#2563EB]/10 hover:text-[#2563EB]
                     dark:text-[#94A3B8] dark:hover:bg-[#3B82F6]/15 dark:hover:text-[#60A5FA]"
              active-class="!bg-[#2563EB]/10 !text-[#2563EB] !font-semibold
                            dark:!bg-[#3B82F6]/15 dark:!text-[#60A5FA]"
            >
              <span class="flex items-center gap-3">
                <component
                  :is="category.icon"
                  class="h-[17px] w-[17px] text-[#94A3B8] transition
                         group-hover:text-[#2563EB] dark:text-[#64748B] dark:group-hover:text-[#3B82F6]"
                />
                {{ category.name }}
              </span>
              <ChevronRight
                class="h-4 w-4 text-[#CBD5E1] transition group-hover:translate-x-0.5 group-hover:text-[#2563EB]
                       dark:text-[#475569] dark:group-hover:text-[#3B82F6]"
              />
            </NuxtLink>
          </nav>
  
          <!-- Support card -->
          <div
            class="mt-8 rounded-xl bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE]/60 p-4 ring-1 ring-[#BFDBFE]
                   dark:from-[#1E3A8A]/30 dark:to-[#1E3A8A]/10 dark:ring-[#3B82F6]/20"
          >
            <div
              class="mb-3 flex h-9 w-9 items-center justify-center rounded-full
                     bg-[#DBEAFE] text-[#2563EB] dark:bg-[#3B82F6]/20 dark:text-[#60A5FA]"
            >
              <Headphones class="h-[18px] w-[18px]" />
            </div>
            <h4 class="text-sm font-semibold text-[#0F172A] dark:text-[#EDF1F7]">Need help?</h4>
            <p class="mt-1 text-xs leading-5 text-[#475569] dark:text-[#94A3B8]">
              Our support team is always ready to assist you.
            </p>
            <NuxtLink
              to="/contact"
              class="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] transition
                     hover:gap-2 dark:text-[#60A5FA]"
            >
              Contact Support <span aria-hidden="true">→</span>
            </NuxtLink>
          </div>
        </div>
      </aside>
  
      <!-- ============ MOBILE DRAWER ============ -->
      <Transition name="drawer">
        <div
          v-if="menuOpen"
          class="fixed inset-0 z-[100] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <!-- Backdrop -->
          <Transition name="backdrop" appear>
            <div
              v-if="menuOpen"
              class="absolute inset-0 bg-black/50 backdrop-blur-sm dark:bg-black/70"
              @click="menuOpen = false"
            />
          </Transition>
  
          <!-- Panel -->
          <Transition name="panel" appear>
            <div
              v-if="menuOpen"
              class="absolute right-0 top-0 flex h-full w-[85%] max-w-[360px] flex-col
                     bg-white shadow-2xl will-change-transform dark:bg-[#121621]"
            >
              <!-- Drawer header -->
              <div class="flex h-[60px] items-center justify-between border-b border-[#E5E7EB] px-5 dark:border-[#2E3548]">
                <span class="text-xl font-extrabold tracking-tight text-[#2563EB] dark:text-[#3B82F6]">
                  e<span class="text-[#0F172A] dark:text-[#EDF1F7]">.</span>mox
                </span>
                <button
                  @click="menuOpen = false"
                  aria-label="Close menu"
                  class="rounded-lg p-2 text-[#475569] transition hover:bg-[#F3F4F6] hover:text-[#0F172A]
                         active:scale-95 dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
                >
                  <X class="h-5 w-5" />
                </button>
              </div>
  
              <!-- Drawer body -->
              <div class="flex-1 overflow-y-auto px-4 py-5">
  
                <h3 class="mb-3 px-2 text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                  My Account
                </h3>
                <div class="space-y-0.5">
                  <NuxtLink
                    v-for="link in accountLinks"
                    :key="link.to"
                    :to="link.to"
                    @click="menuOpen = false"
                    class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-[#475569]
                           transition hover:bg-[#2563EB]/10 hover:text-[#2563EB]
                           dark:text-[#94A3B8] dark:hover:bg-[#3B82F6]/15 dark:hover:text-[#60A5FA]"
                  >
                    <component :is="link.icon" class="h-[18px] w-[18px]" />
                    {{ link.name }}
                  </NuxtLink>
                </div>
  
                <div class="my-5 border-t border-[#E5E7EB] dark:border-[#2E3548]"></div>
  
                <h3 class="mb-3 px-2 text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                  Shop by Category
                </h3>
                <nav class="space-y-0.5">
                  <NuxtLink
                    v-for="category in categories"
                    :key="category.slug"
                    :to="`/category/${category.slug}`"
                    @click="menuOpen = false"
                    class="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium
                           text-[#475569] transition hover:bg-[#2563EB]/10 hover:text-[#2563EB]
                           dark:text-[#94A3B8] dark:hover:bg-[#3B82F6]/15 dark:hover:text-[#60A5FA]"
                  >
                    <span class="flex items-center gap-3">
                      <component :is="category.icon" class="h-[18px] w-[18px]" />
                      {{ category.name }}
                    </span>
                    <ChevronRight class="h-4 w-4 text-[#CBD5E1] dark:text-[#475569]" />
                  </NuxtLink>
                </nav>
  
                <div class="my-5 border-t border-[#E5E7EB] dark:border-[#2E3548]"></div>
  
                <nav class="space-y-0.5">
                  <NuxtLink
                    v-for="link in mainLinks"
                    :key="link.to"
                    :to="link.to"
                    @click="menuOpen = false"
                    class="block rounded-lg px-3 py-3 text-sm font-medium text-[#475569]
                           transition hover:bg-[#2563EB]/10 hover:text-[#2563EB]
                           dark:text-[#94A3B8] dark:hover:bg-[#3B82F6]/15 dark:hover:text-[#60A5FA]"
                  >
                    {{ link.name }}
                  </NuxtLink>
                </nav>
              </div>
  
              <!-- Drawer footer -->
              <div class="border-t border-[#E5E7EB] p-4 dark:border-[#2E3548]">
                <NuxtLink
                  to="/account"
                  @click="menuOpen = false"
                  class="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] py-3
                         text-sm font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98]
                         dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
                >
                  <UserRound class="h-4 w-4" />
                  My Account
                </NuxtLink>
              </div>
            </div>
          </Transition>
        </div>
      </Transition>
    </div>
  </template>
  
  <script setup>
  import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
  import {
    Search, UserRound, ShoppingCart, Heart, Menu, X, ChevronRight,
    Headphones, BookOpen, Laptop, Shirt, House, Sparkles, Dumbbell,
    Baby, Car, Gamepad2, Stethoscope, Package, ClipboardList
  } from 'lucide-vue-next'
  
  const menuOpen = ref(false)
  const searchQuery = ref('')
  
  const cartCount = ref(3)
  
  const categories = [
    { name: 'Electronics',            icon: Laptop,     slug: 'electronics' },
    { name: 'Fashion',                icon: Shirt,      slug: 'fashion' },
    { name: 'Home & Living',          icon: House,      slug: 'home-living' },
    { name: 'Beauty & Personal Care', icon: Sparkles,   slug: 'beauty' },
    { name: 'Sports & Outdoors',      icon: Dumbbell,   slug: 'sports' },
    { name: 'Toys & Games',           icon: Gamepad2,   slug: 'toys' },
    { name: 'Automotive',             icon: Car,        slug: 'automotive' },
    { name: 'Books & Stationery',     icon: BookOpen,   slug: 'books' },
    { name: 'Health & Wellness',      icon: Stethoscope, slug: 'health' },
    { name: "Kids' Fashion",          icon: Baby,       slug: 'kids-fashion' }
  ]
  
  const mainLinks = [
    { name: 'Home',         to: '/' },
    { name: 'Shop',         to: '/shop' },
    { name: 'Deals',        to: '/deals' },
    { name: 'New Arrivals', to: '/new-arrivals' },
    { name: 'Best Sellers', to: '/best-sellers' },
    { name: 'Track Order',  to: '/track-order' },
    { name: 'Contact Us',   to: '/contact' }
  ]
  
  const accountLinks = [
    { name: 'My Account',     to: '/account',      icon: UserRound },
    { name: 'My Wishlist',    to: '/wishlist',     icon: Heart },
    { name: 'Shopping Cart',  to: '/cart',         icon: ShoppingCart },
    { name: 'Track My Order', to: '/track-order',  icon: Package },
    { name: 'My Orders',      to: '/orders',       icon: ClipboardList }
  ]
  
  const searchProducts = () => {
    const q = searchQuery.value.trim()
    if (!q) return
    navigateTo({ path: '/search', query: { q } })
    menuOpen.value = false
  }
  
  watch(menuOpen, (open) => {
    if (typeof document === 'undefined') return
    document.body.style.overflow = open ? 'hidden' : ''
  })
  
  const onKey = (e) => { if (e.key === 'Escape') menuOpen.value = false }
  onMounted(() => document.addEventListener('keydown', onKey))
  onBeforeUnmount(() => document.removeEventListener('keydown', onKey))
  
  const focusSearch = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault()
      document.querySelector('input[type="search"]')?.focus()
    }
  }
  onMounted(() => window.addEventListener('keydown', focusSearch))
  onBeforeUnmount(() => window.removeEventListener('keydown', focusSearch))
  </script>
  
  <style scoped>
  .scrollbar-hide {
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  .scrollbar-hide::-webkit-scrollbar { display: none; }
  
  .drawer-enter-active,
  .drawer-leave-active { transition: none; }
  
  .backdrop-enter-active { transition: opacity 0.2s ease-out; }
  .backdrop-leave-active { transition: opacity 0.18s ease-in; }
  .backdrop-enter-from,
  .backdrop-leave-to { opacity: 0; }
  
  .panel-enter-active { transition: transform 0.38s cubic-bezier(0.32, 0.72, 0, 1); }
  .panel-leave-active { transition: transform 0.28s cubic-bezier(0.4, 0, 1, 1); }
  .panel-enter-from,
  .panel-leave-to { transform: translate3d(100%, 0, 0); }
  
  a:focus-visible,
  button:focus-visible {
    outline: 2px solid #2563EB;
    outline-offset: 2px;
    border-radius: 8px;
  }
  html.dark a:focus-visible,
  html.dark button:focus-visible {
    outline-color: #60A5FA;
  }
  
  @media (prefers-reduced-motion: reduce) {
    .panel-enter-active,
    .panel-leave-active,
    .backdrop-enter-active,
    .backdrop-leave-active {
      transition-duration: 0.01ms !important;
    }
  }
  </style>