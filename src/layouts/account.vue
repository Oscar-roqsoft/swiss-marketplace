<template>
    <div class="flex h-screen flex-col bg-[#F7F8FA] dark:bg-[#080B14]">
  
      <!-- ===== Top bar (fixed height, never scrolls) ===== -->
      <div class="flex-shrink-0 border-b border-[#E5E7EB] bg-white dark:border-[#2E3548] dark:bg-[#121621]">
        <div class="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div class="flex h-14 items-center justify-between">
  
            <!-- Breadcrumb -->
            <nav class="flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
              <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
              <ChevronRight class="h-3.5 w-3.5" />
              <span class="text-[#0F172A] dark:text-[#EDF1F7]">Account</span>
            </nav>
  
            <!-- Mobile menu button -->
            <button
              type="button"
              @click="mobileMenu = true"
              class="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-3 text-[13px] font-medium text-[#0F172A] transition hover:border-[#94A3B8] lg:hidden dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7]"
            >
              <Menu class="h-4 w-4" />
              Menu
            </button>
          </div>
        </div>
      </div>
  
      <!-- ===== Body: fills remaining height, both columns scroll independently ===== -->
      <div class="min-h-0 flex-1">
        <div class="mx-auto h-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div class="grid h-full gap-6 lg:grid-cols-[240px_1fr]">
  
            <!-- ===== Sidebar (desktop, own scroll) ===== -->
            <aside class="hidden min-h-0 lg:block">
              <div class="h-full overflow-y-auto py-6 pr-2 scrollbar-thin">
                <AccountNav />
              </div>
            </aside>
  
            <!-- ===== Content slot (own scroll) ===== -->
            <div class="min-h-0 min-w-0 overflow-y-auto py-6 scrollbar-thin">
              <slot />
            </div>
          </div>
        </div>
      </div>
  
      <!-- ===== Mobile menu drawer ===== -->
      <Transition name="drawer">
        <div
          v-if="mobileMenu"
          class="fixed inset-0 z-[100] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Account menu"
        >
          <Transition name="backdrop" appear>
            <div
              v-if="mobileMenu"
              class="absolute inset-0 bg-black/50 backdrop-blur-sm dark:bg-black/70"
              @click="mobileMenu = false"
            />
          </Transition>
  
          <Transition name="panel" appear>
            <div
              v-if="mobileMenu"
              class="absolute left-0 top-0 flex h-full w-[85%] max-w-[320px] flex-col bg-white shadow-2xl will-change-transform dark:bg-[#121621]"
            >
              <!-- Header -->
              <div class="flex h-16 shrink-0 items-center justify-between border-b border-[#E5E7EB] px-4 dark:border-[#2E3548]">
                <span class="text-[15px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">My account</span>
                <button
                  @click="mobileMenu = false"
                  aria-label="Close"
                  class="rounded-lg p-2 text-[#475569] transition hover:bg-[#F3F4F6] dark:text-[#94A3B8] dark:hover:bg-[#1B202E]"
                >
                  <X class="h-5 w-5" />
                </button>
              </div>
  
              <!-- Body (scrollable) -->
              <div class="min-h-0 flex-1 overflow-y-auto p-3 scrollbar-thin">
                <AccountNav @navigate="mobileMenu = false" />
              </div>
            </div>
          </Transition>
        </div>
      </Transition>
    </div>
  </template>
  
  <script setup>
  import { ref, watch } from 'vue'
  import { ChevronRight, Menu, X } from 'lucide-vue-next'
  
  const mobileMenu = ref(false)
  
  watch(mobileMenu, (open) => {
    if (typeof document === 'undefined') return
    document.body.style.overflow = open ? 'hidden' : ''


  })

 
  
  const onKey = (e) => { if (e.key === 'Escape') mobileMenu.value = false }
  onMounted(() => document.addEventListener('keydown', onKey))
  onBeforeUnmount(() => document.removeEventListener('keydown', onKey))
  </script>
  
  <style scoped>
  /* ===== Drawer transitions ===== */
  .drawer-enter-active,
  .drawer-leave-active { transition: none; }
  
  .backdrop-enter-active { transition: opacity 0.2s ease-out; }
  .backdrop-leave-active { transition: opacity 0.18s ease-in; }
  .backdrop-enter-from,
  .backdrop-leave-to { opacity: 0; }
  
  .panel-enter-active { transition: transform 0.35s cubic-bezier(0.32, 0.72, 0, 1); }
  .panel-leave-active { transition: transform 0.25s cubic-bezier(0.4, 0, 1, 1); }
  .panel-enter-from,
  .panel-leave-to { transform: translate3d(-100%, 0, 0); }
  
  /* ===== Slim scrollbar ===== */
  .scrollbar-thin {
    scrollbar-width: thin;
    scrollbar-color: #E5E7EB transparent;
  }
  .scrollbar-thin::-webkit-scrollbar { width: 6px; height: 6px; }
  .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
  .scrollbar-thin::-webkit-scrollbar-thumb {
    background: #E5E7EB;
    border-radius: 3px;
    transition: background 0.2s ease;
  }
  .scrollbar-thin::-webkit-scrollbar-thumb:hover { background: #CBD5E1; }
  
  :global(.dark) .scrollbar-thin { scrollbar-color: #2E3548 transparent; }
  :global(.dark) .scrollbar-thin::-webkit-scrollbar-thumb { background: #2E3548; }
  :global(.dark) .scrollbar-thin::-webkit-scrollbar-thumb:hover { background: #475569; }
  
  /* ===== Reduced motion ===== */
  @media (prefers-reduced-motion: reduce) {
    .panel-enter-active,
    .panel-leave-active,
    .backdrop-enter-active,
    .backdrop-leave-active {
      transition-duration: 0.01ms !important;
    }
  }
  </style>