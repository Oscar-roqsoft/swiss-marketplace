<template>
  <div class="h-screen w-full bg-[#F7F8FA] text-[#0F172A] antialiased dark:bg-[#080B14] dark:text-[#EDF1F7]">

    <!-- ============ DESKTOP HEADER ============ -->
    <header
      class="sticky top-0 z-40 hidden border-b border-[#E5E7EB] bg-white/95 backdrop-blur
             dark:border-[#2E3548] dark:bg-[#121621] lg:block"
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
          <div class="relative max-w-2xl flex-1">
            <form
              @submit.prevent="searchProducts"
              class="group flex items-center rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] px-4
                     transition focus-within:border-[#2563EB] focus-within:bg-white
                     focus-within:ring-4 focus-within:ring-[#2563EB]/10
                     dark:border-[#2E3548] dark:bg-[#1B202E] dark:focus-within:border-[#3B82F6]
                     dark:focus-within:bg-[#121621] dark:focus-within:ring-[#3B82F6]/15"
            >
              <Search class="h-[18px] w-[18px] shrink-0 text-[#94A3B8] transition group-focus-within:text-[#2563EB] dark:text-[#64748B] dark:group-focus-within:text-[#3B82F6]" />

              <input
                v-model="searchQuery"
                type="search"
                placeholder="Search for products, brands and more…"
                class="h-11 w-full bg-transparent px-3 text-sm font-medium text-[#0F172A] outline-none
                       placeholder:font-normal placeholder:text-[#94A3B8]
                       dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]"
                @keydown.enter.prevent="searchProducts"
                @focus="searchOpen = true"
                @blur="searchOpen = false"
              />

              <button
                v-if="searchQuery"
                type="button"
                aria-label="Clear search"
                @click="searchQuery = ''"
                class="mr-1 cursor-pointer rounded-full p-1 text-[#94A3B8] transition hover:bg-[#E5E7EB] hover:text-[#475569]
                       dark:text-[#64748B] dark:hover:bg-[#2E3548] dark:hover:text-[#94A3B8]"
              >
                <X class="h-4 w-4" />
              </button>

              <kbd class="hidden items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-1.5 py-0.5
                          text-[10px] font-medium text-[#94A3B8]
                          dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#64748B] xl:flex">
                <span>{{ isMac ? '⌘' : 'Ctrl' }}</span><span>K</span>
              </kbd>
            </form>

            <!-- Live dropdown -->
            <Transition
              enter-active-class="transition duration-150 ease-out"
              enter-from-class="scale-95 opacity-0 -translate-y-1"
              enter-to-class="scale-100 opacity-100 translate-y-0"
              leave-active-class="transition duration-100 ease-in"
              leave-from-class="scale-100 opacity-100"
              leave-to-class="scale-95 opacity-0"
            >
              <ul
                v-if="searchOpen && searchQuery.trim()"
                class="absolute left-0 right-0 z-50 mt-2 max-h-[420px] overflow-y-auto
                       rounded-xl border border-[#E5E7EB] bg-white p-1.5 shadow-xl
                       dark:border-[#2E3548] dark:bg-[#121621]"
                @mousedown.prevent
              >
                <li v-if="searchResults.length === 0" class="px-3 py-4 text-center text-sm text-[#94A3B8]">
                  No products match "{{ searchQuery }}"
                </li>

                <li v-for="p in searchResults" :key="p.id">
                  <NuxtLink
                    :to="`/product/${p.id}`"
                    class="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 transition hover:bg-[#F3F4F6]
                           dark:hover:bg-[#1B202E]"
                    @click="searchOpen = false"
                  >
                    <img
                      :src="p.image || '/images/placeholder.png'"
                      :alt="p.name"
                      class="h-10 w-10 shrink-0 rounded-md bg-[#F3F4F6] object-contain dark:bg-[#1B202E]"
                    />
                    <div class="min-w-0 flex-1">
                      <p class="truncate text-sm font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                        {{ p.name }}
                      </p>
                      <p class="truncate text-xs text-[#94A3B8] dark:text-[#64748B]">
                        {{ p.brand || p.category?.name || '' }}
                      </p>
                    </div>
                    <span class="text-sm font-bold text-[#2563EB] dark:text-[#60A5FA]">
                      {{ formatPrice(p.price) }}
                    </span>
                  </NuxtLink>
                </li>

                <li v-if="searchResults.length > 0" class="mt-1 border-t border-[#E5E7EB] pt-1 dark:border-[#2E3548]">
                  <button
                    type="button"
                    class="w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm font-semibold text-[#2563EB]
                           transition hover:bg-[#2563EB]/10 dark:text-[#60A5FA] dark:hover:bg-[#3B82F6]/15"
                    @click="searchProducts"
                  >
                    See all results for "{{ searchQuery }}" →
                  </button>
                </li>
              </ul>
            </Transition>
          </div>

          <!-- Actions -->
          <div class="flex items-center gap-2">

            <UiThemeToggle />

            <!-- Logged out -->
            <NuxtLink
              v-if="!auth.isAuthenticated"
              to="/login"
              class="group flex flex-col items-center gap-1 rounded-lg px-3 py-2 text-[#475569] transition
                     hover:bg-[#2563EB]/10 hover:text-[#2563EB]
                     dark:text-[#94A3B8] dark:hover:bg-[#3B82F6]/15 dark:hover:text-[#60A5FA]"
            >
              <UserRound class="h-5 w-5 transition group-hover:-translate-y-0.5" />
              <span class="text-[11px] font-medium">Sign in</span>
            </NuxtLink>

            <!-- Logged in -->
            <div v-else class="relative" id="account-menu">
              <button
                @click="accountMenu = !accountMenu"
                class="group flex cursor-pointer flex-col items-center gap-1 rounded-lg px-3 py-2 text-[#2563EB] transition hover:bg-[#2563EB]/10 dark:text-[#60A5FA] dark:hover:bg-[#3B82F6]/15"
              >
                <div class="flex h-7 w-7 items-center justify-center rounded-full bg-[#2563EB] text-[11px] font-bold text-white dark:bg-[#3B82F6]">
                  {{ auth.user?.name?.charAt(0).toUpperCase() || 'U' }}
                </div>
                <span class="text-[11px] font-medium">{{ auth.user?.name?.split(' ')[0] || 'Account' }}</span>
              </button>

              <Transition
                enter-active-class="transition duration-150 ease-out"
                enter-from-class="scale-95 opacity-0 -translate-y-1"
                leave-active-class="transition duration-100 ease-in"
                leave-to-class="scale-95 opacity-0"
              >
                <div
                  v-if="accountMenu"
                  class="absolute right-0 z-30 mt-2 w-56 origin-top-right rounded-xl border border-[#E5E7EB] bg-white p-1.5 shadow-xl dark:border-[#2E3548] dark:bg-[#121621]"
                >
                  <div class="border-b border-[#F3F4F6] px-3 pb-3 pt-2 dark:border-[#1B202E]">
                    <p class="truncate text-[13px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                      {{ auth.user?.name }}
                    </p>
                    <p class="truncate text-[11px] text-[#94A3B8] dark:text-[#64748B]">
                      {{ auth.user?.email }}
                    </p>
                  </div>

                  <NuxtLink
                    to="/account"
                    @click="accountMenu = false"
                    class="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-[#475569] transition hover:bg-[#F3F4F6] dark:text-[#94A3B8] dark:hover:bg-[#1B202E]"
                  >
                    <UserRound class="h-4 w-4" />
                    My account
                  </NuxtLink>

                  <NuxtLink
                    to="/account/orders"
                    @click="accountMenu = false"
                    class="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-[#475569] transition hover:bg-[#F3F4F6] dark:text-[#94A3B8] dark:hover:bg-[#1B202E]"
                  >
                    <Package class="h-4 w-4" />
                    My orders
                  </NuxtLink>

                  <NuxtLink
                    to="/account/wallet"
                    @click="accountMenu = false"
                    class="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-[#475569] transition hover:bg-[#F3F4F6] dark:text-[#94A3B8] dark:hover:bg-[#1B202E]"
                  >
                    <Wallet class="h-4 w-4" />
                    Wallet
                  </NuxtLink>

                  <div class="my-1 h-px bg-[#F3F4F6] dark:bg-[#1B202E]" />

                  <button
                    type="button"
                    @click="handleLogout"
                    class="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-[#EF4444] transition hover:bg-[#EF4444]/5 dark:text-[#F87171] dark:hover:bg-[#F87171]/10"
                  >
                    <LogOut class="h-4 w-4" />
                    Sign out
                  </button>
                </div>
              </Transition>
            </div>

            <NuxtLink
              to="/wishlist"
              class="group relative flex flex-col items-center gap-1 rounded-lg px-3 py-2 text-[#475569] transition
                     hover:bg-[#2563EB]/10 hover:text-[#2563EB]
                     dark:text-[#94A3B8] dark:hover:bg-[#3B82F6]/15 dark:hover:text-[#60A5FA]"
              active-class="!text-[#2563EB] dark:!text-[#60A5FA]"
            >
              <Heart class="h-5 w-5 transition group-hover:-translate-y-0.5" />
              <span
                v-if="wishlist.count > 0"
                class="absolute -right-0 -top-0 flex h-[18px] min-w-[18px] items-center justify-center
                       rounded-full bg-[#EF4444] px-1 text-[10px] font-bold tabular-nums text-white
                       ring-2 ring-white dark:bg-[#F87171] dark:ring-[#121621]"
              >
                {{ wishlist.count > 99 ? '99+' : wishlist.count }}
              </span>
              <span class="text-[11px] font-medium">Wishlist</span>
            </NuxtLink>

            <button
              type="button"
              @click="cart.open()"
              class="group relative flex cursor-pointer flex-col items-center gap-1 rounded-lg px-3 py-2 text-[#475569] transition
                     hover:bg-[#2563EB]/10 hover:text-[#2563EB]
                     dark:text-[#94A3B8] dark:hover:bg-[#3B82F6]/15 dark:hover:text-[#60A5FA]"
            >
              <ShoppingCart class="h-5 w-5 transition group-hover:-translate-y-0.5" />
              <span
                v-if="cart.count > 0"
                class="absolute -right-0 -top-0 flex h-[18px] min-w-[18px] items-center justify-center
                       rounded-full bg-[#2563EB] px-1 text-[10px] font-bold tabular-nums text-white
                       ring-2 ring-white dark:bg-[#3B82F6] dark:ring-[#121621]"
              >
                {{ cart.count > 99 ? '99+' : cart.count }}
              </span>
              <span class="text-[11px] font-medium">Cart</span>
            </button>
          </div>
        </div>

        <!-- Secondary nav -->
        <div class="flex h-12 items-center gap-6 border-t border-[#E5E7EB] dark:border-[#2E3548]">

          <NuxtLink
            to="/category"
            class="flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white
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
              class="relative flex h-full cursor-pointer items-center px-3 text-sm font-medium text-[#475569] transition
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
             dark:border-[#2E3548] dark:bg-[#121621] lg:hidden"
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
            to="/wishlist"
            aria-label="Wishlist"
            class="relative cursor-pointer rounded-lg p-2 text-[#475569] transition hover:bg-[#F3F4F6] hover:text-[#0F172A]
                   active:scale-95 dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
          >
            <Heart class="h-[22px] w-[22px]" />
            <span
              v-if="wishlist.count > 0"
              class="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full
                     bg-[#EF4444] px-1 text-[9px] font-bold tabular-nums text-white ring-2 ring-white
                     dark:bg-[#F87171] dark:ring-[#121621]"
            >
              {{ wishlist.count > 99 ? '99+' : wishlist.count }}
            </span>
          </NuxtLink>

          <button
            type="button"
            @click="cart.open()"
            aria-label="Cart"
            class="relative cursor-pointer rounded-lg p-2 text-[#475569] transition hover:bg-[#F3F4F6] hover:text-[#0F172A]
                   active:scale-95 dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
          >
            <ShoppingCart class="h-[22px] w-[22px]" />
            <span
              v-if="cart.count > 0"
              class="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full
                     bg-[#2563EB] px-1 text-[9px] font-bold tabular-nums text-white ring-2 ring-white
                     dark:bg-[#3B82F6] dark:ring-[#121621]"
            >
              {{ cart.count > 99 ? '99+' : cart.count }}
            </span>
          </button>

          <button
            @click="menuOpen = true"
            aria-label="Open menu"
            :aria-expanded="menuOpen"
            class="cursor-pointer rounded-lg p-2 text-[#475569] transition hover:bg-[#F3F4F6] hover:text-[#0F172A]
                   active:scale-95 dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
          >
            <Menu class="h-[22px] w-[22px]" />
          </button>
        </div>
      </div>

      <!-- Search -->
      <div class="relative px-4 pb-3">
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
            @keydown.enter.prevent="searchProducts"
            @focus="searchOpen = true"
            @blur="searchOpen = false"
          />
          <button v-if="searchQuery" type="button" aria-label="Clear" @click="searchQuery = ''"
                  class="cursor-pointer">
            <X class="h-4 w-4 text-[#94A3B8] dark:text-[#64748B]" />
          </button>
        </form>

        <ul
          v-if="searchOpen && searchQuery.trim()"
          class="absolute left-4 right-4 top-[52px] z-50 max-h-[50vh] overflow-y-auto
                 rounded-xl border border-[#E5E7EB] bg-white p-1.5 shadow-xl
                 dark:border-[#2E3548] dark:bg-[#121621]"
          @mousedown.prevent
        >
          <li v-if="searchResults.length === 0" class="px-3 py-4 text-center text-sm text-[#94A3B8]">
            No matches
          </li>
          <li v-for="p in searchResults" :key="p.id">
            <NuxtLink
              :to="`/product/${p.id}`"
              class="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 transition hover:bg-[#F3F4F6] dark:hover:bg-[#1B202E]"
              @click="searchOpen = false; menuOpen = false"
            >
              <img :src="p.image || '/images/placeholder.png'" :alt="p.name"
                   class="h-9 w-9 shrink-0 rounded-md bg-[#F3F4F6] object-contain dark:bg-[#1B202E]" />
              <span class="truncate text-sm font-medium text-[#0F172A] dark:text-[#EDF1F7]">{{ p.name }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Horizontal categories -->
      <div class="overflow-x-auto border-t border-[#E5E7EB] scrollbar-hide dark:border-[#2E3548]">
        <div class="flex h-12 w-max items-center gap-1 px-3">
          <NuxtLink
            to="/category"
            class="shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-sm font-bold text-[#0F172A] transition
                   hover:bg-[#F3F4F6] dark:text-[#EDF1F7] dark:hover:bg-[#1B202E]"
          >
            Categories
          </NuxtLink>

          <NuxtLink
            v-for="category in categories"
            :key="category.slug"
            :to="`/category/${category.slug}`"
            class="shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium text-[#475569] transition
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
            to="/category"
            class="cursor-pointer text-xs font-semibold text-[#2563EB] transition hover:underline dark:text-[#3B82F6]"
          >
            View All
          </NuxtLink>
        </div>

        <nav class="space-y-0.5" aria-label="Categories">
          <NuxtLink
            v-for="category in categories"
            :key="category.slug"
            :to="`/category/${category.slug}`"
            class="group flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium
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
            class="mt-3 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#2563EB] transition
                   hover:gap-2 dark:text-[#60A5FA]"
          >
            Contact Support <span aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>
    </aside>

    <!-- ============ MAIN CONTENT ============ -->
    <main class="h-full flex-1 overflow-y-auto lg:ml-[245px]">
      <slot />

      <footer class="w-full border-t border-[#E5E7EB] bg-white pb-10 dark:border-[#2E3548] dark:bg-[#121621]">
        <!-- Top band: newsletter -->
        <div class="border-b border-[#E5E7EB] dark:border-[#2E3548]">
          <div class="mx-auto max-w-[1600px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
            <div class="grid gap-6 lg:grid-cols-2 lg:items-center">
              <div>
                <h3 class="text-lg font-bold text-[#0F172A] sm:text-xl dark:text-[#EDF1F7]">
                  Get the best deals first
                </h3>
                <p class="mt-1.5 text-sm text-[#475569] dark:text-[#94A3B8]">
                  Subscribe for early access to sales, new arrivals, and members-only offers.
                </p>
              </div>

              <form @submit.prevent="subscribe" class="flex flex-col gap-2 sm:flex-row">
                <div class="relative flex-1">
                  <Mail
                    class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2
                           text-[#94A3B8] dark:text-[#64748B]"
                  />
                  <input
                    v-model="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    aria-label="Email address"
                    class="h-12 w-full rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] pl-10 pr-4
                           text-sm text-[#0F172A] outline-none transition
                           placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white
                           focus:ring-4 focus:ring-[#2563EB]/10
                           dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#EDF1F7]
                           dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6]
                           dark:focus:bg-[#121621] dark:focus:ring-[#3B82F6]/15"
                  />
                </div>

                <button
                  type="submit"
                  class="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6
                         text-sm font-semibold text-white shadow-sm transition
                         hover:bg-[#1D4ED8] active:scale-[0.98]
                         dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
                >
                  Subscribe
                  <ArrowRight class="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        <!-- Middle band: link columns -->
        <div class="mx-auto max-w-[1600px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            <!-- Brand column -->
            <div class="lg:col-span-2">
              <NuxtLink to="/" class="inline-block" aria-label="e.mox home">
                <span class="text-2xl font-extrabold leading-none tracking-tight text-[#2563EB] dark:text-[#3B82F6]">
                  e<span class="text-[#0F172A] dark:text-[#EDF1F7]">.</span>mox
                </span>
              </NuxtLink>

              <p class="mt-4 max-w-sm text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                Your trusted marketplace for everyday essentials — from electronics and fashion
                to home, beauty, and beyond.
              </p>

              <div class="mt-6 flex items-center gap-2">
                <a
                  v-for="social in socials"
                  :key="social.name"
                  :href="social.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="social.name"
                  class="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl
                         border border-[#E5E7EB] bg-white text-[#475569] transition
                         hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white
                         dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#94A3B8]
                         dark:hover:border-[#3B82F6] dark:hover:bg-[#3B82F6] dark:hover:text-white"
                >
                  <component :is="social.icon" class="h-[18px] w-[18px]" />
                </a>
              </div>

              <div class="mt-8">
                <p class="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                  We accept
                </p>
                <div class="flex flex-wrap items-center gap-2">
                  <span
                    v-for="pay in payments"
                    :key="pay"
                    class="rounded-md border border-[#E5E7EB] bg-[#F3F4F6] px-2.5 py-1 text-[10px]
                           font-bold uppercase tracking-wider text-[#475569]
                           dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#94A3B8]"
                  >
                    {{ pay }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Link columns -->
            <div v-for="group in footerLinks" :key="group.title">
              <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                {{ group.title }}
              </h4>
              <ul class="mt-4 space-y-2.5">
                <li v-for="link in group.links" :key="link.to">
                  <NuxtLink
                    :to="link.to"
                    class="cursor-pointer text-sm font-medium text-[#475569] transition hover:text-[#2563EB]
                           dark:text-[#94A3B8] dark:hover:text-[#60A5FA]"
                  >
                    {{ link.name }}
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Bottom band -->
        <div class="border-t border-[#E5E7EB] dark:border-[#2E3548]">
          <div class="mx-auto max-w-[1600px] px-4 py-5 sm:px-6 lg:px-8">
            <div class="flex flex-col items-center justify-between gap-3 sm:flex-row">
              <p class="text-xs text-[#94A3B8] dark:text-[#64748B]">
                © {{ currentYear }} e.mox. All rights reserved.
              </p>

              <nav class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2" aria-label="Legal">
                <NuxtLink
                  v-for="link in legalLinks"
                  :key="link.to"
                  :to="link.to"
                  class="cursor-pointer text-xs font-medium text-[#475569] transition hover:text-[#2563EB]
                         dark:text-[#94A3B8] dark:hover:text-[#60A5FA]"
                >
                  {{ link.name }}
                </NuxtLink>
              </nav>
            </div>
          </div>
        </div>
      </footer>
    </main>

    <!-- ============ MOBILE DRAWER ============ -->
    <Transition name="drawer">
      <div
        v-if="menuOpen"
        class="fixed inset-0 z-[100] lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <Transition name="backdrop" appear>
          <div
            v-if="menuOpen"
            class="absolute inset-0 bg-black/50 backdrop-blur-sm dark:bg-black/70"
            @click="menuOpen = false"
          />
        </Transition>

        <Transition name="panel" appear>
          <div
            v-if="menuOpen"
            class="absolute right-0 top-0 flex h-full w-[85%] max-w-[360px] flex-col
                   bg-white shadow-2xl will-change-transform dark:bg-[#121621]"
          >
            <div class="flex h-[60px] items-center justify-between border-b border-[#E5E7EB] px-5 dark:border-[#2E3548]">
              <span class="text-xl font-extrabold tracking-tight text-[#2563EB] dark:text-[#3B82F6]">
                e<span class="text-[#0F172A] dark:text-[#EDF1F7]">.</span>mox
              </span>
              <button
                @click="menuOpen = false"
                aria-label="Close menu"
                class="cursor-pointer rounded-lg p-2 text-[#475569] transition hover:bg-[#F3F4F6] hover:text-[#0F172A]
                       active:scale-95 dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
              >
                <X class="h-5 w-5" />
              </button>
            </div>

            <div class="flex-1 overflow-y-auto px-4 py-5">
              <nav class="space-y-0.5">
                <NuxtLink
                  v-for="link in mainLinks"
                  :key="link.to"
                  :to="link.to"
                  @click="menuOpen = false"
                  class="block cursor-pointer rounded-lg px-3 py-3 text-sm font-medium text-[#475569]
                         transition hover:bg-[#2563EB]/10 hover:text-[#2563EB]
                         dark:text-[#94A3B8] dark:hover:bg-[#3B82F6]/15 dark:hover:text-[#60A5FA]"
                  active-class="!bg-[#2563EB]/10 !text-[#2563EB] !font-semibold
                                dark:!bg-[#3B82F6]/15 dark:!text-[#60A5FA]"
                >
                  {{ link.name }}
                </NuxtLink>
              </nav>

              <div class="my-5 border-t border-[#E5E7EB] dark:border-[#2E3548]"></div>

              <h3 class="mb-3 px-2 text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                My Account
              </h3>
              <div class="space-y-0.5">
                <NuxtLink
                  v-for="link in accountLinks"
                  :key="link.to"
                  :to="link.to"
                  @click="menuOpen = false"
                  class="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-[#475569]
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
                  class="flex cursor-pointer items-center justify-between rounded-lg px-3 py-3 text-sm font-medium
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
            </div>

            <div class="border-t border-[#E5E7EB] p-4 dark:border-[#2E3548] space-y-2">
              <NuxtLink
                to="/account"
                @click="menuOpen = false"
                class="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] py-3
                       text-sm font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98]
                       dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
              >
                <UserRound class="h-4 w-4" />
                My Account
              </NuxtLink>
              <NuxtLink
                to="/account"
                @click="handleLogout"
                class="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#f84444] py-3
                       text-sm font-semibold text-white transition hover:bg-[#f84444] active:scale-[0.98]
                       dark:bg-[#f84444] dark:hover:bg-[#f84444]"
              >
                <LogOut class="h-4 w-4" />
                Sign out
              </NuxtLink>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>

    <!-- Cart drawer + toasts -->
    <CartDrawer />
    <ToastContainer />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import {
  Search, UserRound, ShoppingCart, Heart, Menu, X, ChevronRight,
  Headphones, BookOpen, Laptop, Shirt, House, Sparkles, Dumbbell,
  Baby, Car, Gamepad2, Stethoscope, Package, ClipboardList, LogOut,
  Mail, ArrowRight, Facebook, Instagram, Twitter, Youtube,Wallet
} from 'lucide-vue-next'

import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'
import { useAuthStore } from '@/stores/auth'
import { useCategoriesStore } from '@/stores/categories'
import { useProductsStore } from '@/stores/products'
import { useAuthActions } from '@/composables/actions/auth'
import { useCartActions } from '@/composables/actions/cart'
import { useWishlistActions } from '@/composables/actions/wishlist'
import { useCategoriesActions } from '@/composables/actions/categories'
import { useProductFilters } from '~/composables/useProductFilters'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()
const wishlist = useWishlistStore()
const auth = useAuthStore()
const categoriesStore = useCategoriesStore()
const productsStore = useProductsStore()
const authActions = useAuthActions()
const cartActions = useCartActions()
const wishlistActions = useWishlistActions()
const categoriesActions = useCategoriesActions()
const { filters } = useProductFilters()

// ─── Local state ───────────────────────────────────────
const menuOpen = ref(false)
const searchQuery = ref('')
const searchOpen = ref(false)
const accountMenu = ref(false)
const email = ref('')
const currentYear = new Date().getFullYear()

// Platform detection for ⌘K vs Ctrl K label
const isMac =
  typeof navigator !== 'undefined' &&
  /Mac|iPhone|iPad/.test(navigator.platform)

// ─── Icon map ──────────────────────────────────────────
const iconMap = {
  laptop: Laptop, electronics: Laptop,
  shirt: Shirt, fashion: Shirt,
  house: House, 'home-living': House, home: House,
  sparkles: Sparkles, beauty: Sparkles,
  dumbbell: Dumbbell, sports: Dumbbell,
  gamepad: Gamepad2, toys: Gamepad2,
  car: Car, automotive: Car,
  book: BookOpen, books: BookOpen,
  stethoscope: Stethoscope, health: Stethoscope,
  baby: Baby, 'kids-fashion': Baby,
}
const getIcon = (name) =>
  iconMap[name?.toLowerCase()] || iconMap[name?.toLowerCase().replace('-', '')] || Package

const categories = computed(() =>
  categoriesStore.categories.map((c) => ({
    ...c,
    icon: getIcon(c.icon),
  }))
)

// ─── Price formatter ──────────────────────────────────
const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
})
const formatPrice = (n) => priceFormatter.format(Number(n) || 0)

// ─── Live search across the loaded catalog ─────────────
const searchResults = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return []
  return productsStore.items
    .filter((p) => {
      const hay = [p.name, p.brand, p.category?.name, p.description]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
    .slice(0, 8)
})

// Mirror search query to the shared filter when on /shop
watch(searchQuery, (q) => {
  if (route.path === '/shop') filters.search = q
})

// Seed input from ?q=… on /shop
watch(
  () => route.query.q,
  (q) => {
    if (typeof q === 'string') searchQuery.value = q
  },
  { immediate: true }
)

// ─── Static nav ────────────────────────────────────────
const mainLinks = [
  { name: 'Home',         to: '/' },
  { name: 'Shop',         to: '/shop' },
  { name: 'Deals',        to: '/deals' },
  { name: 'New Arrivals', to: '/new-arrivals' },
  { name: 'Best Sellers', to: '/best-sellers' },
  { name: 'Track Order',  to: '/track-order' },
  { name: 'Contact Us',   to: '/contact' },
]

const accountLinks = [
  { name: 'My Account',     to: '/account',      icon: UserRound },
  { name: 'My Wishlist',    to: '/wishlist',     icon: Heart },
  { name: 'Shopping Cart',  to: '/cart',         icon: ShoppingCart },
  { name: 'Track My Order', to: '/track-order',  icon: Package },
  { name: 'My Orders',      to: '/orders',       icon: ClipboardList },
]

const footerLinks = [
  {
    title: 'Shop',
    links: [
      { name: 'All Products',  to: '/shop' },
      { name: 'Categories',    to: '/category' },
      { name: 'Deals',         to: '/deals' },
      { name: 'New Arrivals',  to: '/new-arrivals' },
      { name: 'Best Sellers',  to: '/best-sellers' },
    ],
  },
  {
    title: 'Help',
    links: [
      { name: 'Contact Us',         to: '/contact' },
      { name: 'Track Order',        to: '/track-order' },
      { name: 'Shipping & Returns', to: '/shipping' },
      { name: 'FAQ',                to: '/faq' },
      { name: 'Size Guide',         to: '/size-guide' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About Us',      to: '/about' },
      { name: 'Careers',       to: '/careers' },
      { name: 'Sell on e.mox', to: '/sell' },
    ],
  },
]

const legalLinks = [
  { name: 'Privacy Policy',   to: '/privacy' },
  { name: 'Terms of Service', to: '/terms' },
  { name: 'Cookie Policy',    to: '/cookies' },
  { name: 'Impressum',        to: '/impressum' },
]

const payments = ['Visa', 'Wallet', 'Flutterwave', 'Paystack']

const socials = [
  { name: 'Facebook',  href: '#', icon: Facebook },
  { name: 'Instagram', href: '#', icon: Instagram },
  { name: 'Twitter',   href: '#', icon: Twitter },
  { name: 'YouTube',   href: '#', icon: Youtube },
]

// ─── Handlers ──────────────────────────────────────────
const searchProducts = () => {
  const q = searchQuery.value.trim()
  if (!q) return

  filters.search = q
  searchOpen.value = false
  menuOpen.value = false

  if (route.path !== '/shop') {
    router.push('/shop')
  }
}

const handleLogout = async () => {
  menuOpen.value = false
  accountMenu.value = false
  try {
    await authActions.logout()
  } catch (e) {
    console.error('Logout error:', e)
  }
}

const subscribe = () => {
  if (!email.value) return
  console.log('subscribe:', email.value)
  email.value = ''
}

// ─── Watchers (top-level — NOT inside onMounted) ───────
watch(menuOpen, (open) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = open ? 'hidden' : ''
})

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
    accountMenu.value = false
  }
)

// Re-hydrate cart/wishlist on auth change
watch(
  () => auth.isAuthenticated,
  (isAuth) => {
    if (isAuth) {
      cartActions.fetchCart().catch(() => {})
      wishlistActions.fetchWishlist().catch(() => {})
    } else {
      cart.reset()
      wishlist.reset()
    }
  }
)

// ─── Event handlers ────────────────────────────────────
const handleAccountOutside = (e) => {
  const el = document.getElementById('account-menu')
  if (el && !el.contains(e.target)) accountMenu.value = false
}

const onKey = (e) => {
  if (e.key === 'Escape') {
    menuOpen.value = false
    accountMenu.value = false
    searchOpen.value = false
  }
}

const focusSearch = (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    const visible = [...document.querySelectorAll('input[type="search"]')]
      .find((el) => el.offsetParent !== null)
    visible?.focus()
  }
}

// ─── Lifecycle ─────────────────────────────────────────
onMounted(() => {
  // Hydrate categories (cached — skips if fresh)
  categoriesActions.fetchCategories().catch(() => {})

  // Hydrate auth
  if (auth.token && !auth.user) {
    authActions.fetchCurrentUser().catch(() => {})
  }

  // Hydrate cart + wishlist if logged in
  if (auth.token) {
    cartActions.fetchCart().catch(() => {})
    wishlistActions.fetchWishlist().catch(() => {})
  }

  // Warm up product catalog for search (cached — skips if shop loaded it)
  if (!productsStore.items.length) {
    // Use the same query key as shop/category/home
    import('@/composables/actions/products').then(({ useProductsActions }) => {
      const { fetchProducts } = useProductsActions()
      fetchProducts({ limit: 1000, page: 1 }).catch(() => {})
    })
  }

  document.addEventListener('click', handleAccountOutside)
  document.addEventListener('keydown', onKey)
  window.addEventListener('keydown', focusSearch)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleAccountOutside)
  document.removeEventListener('keydown', onKey)
  window.removeEventListener('keydown', focusSearch)
})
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

/* Global cursor rules — zero specificity so Tailwind can override */
:where(button:not(:disabled)),
:where([role="button"]:not(:disabled)),
:where(a[href]),
:where(summary) {
  cursor: pointer;
}
:where(button:disabled) {
  cursor: not-allowed;
}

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