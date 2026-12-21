<template>
  <Transition name="drawer">
    <div
      v-if="cart.isOpen"
      class="fixed inset-0 z-[110]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <!-- Backdrop -->
      <Transition name="backdrop" appear>
        <div
          v-if="cart.isOpen"
          class="absolute inset-0 bg-black/50 backdrop-blur-sm dark:bg-black/70"
          @click="cart.close()"
        />
      </Transition>

      <!-- Panel -->
      <Transition name="panel" appear>
        <div
          v-if="cart.isOpen"
          class="absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col bg-white shadow-2xl will-change-transform dark:bg-[#121621]"
        >
          <!-- Header -->
          <div class="flex h-[68px] shrink-0 items-center justify-between border-b border-[#E5E7EB] px-5 dark:border-[#2E3548]">
            <div class="flex items-center gap-2.5">
              <ShoppingBag class="h-5 w-5 text-[#0F172A] dark:text-[#EDF1F7]" />
              <h2 class="text-[17px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
                Your cart
              </h2>
              <span
                v-if="cart.count > 0"
                class="rounded-full bg-[#F3F4F6] px-2 py-0.5 text-[12px] font-semibold tabular-nums text-[#475569] dark:bg-[#1B202E] dark:text-[#94A3B8]"
              >
                {{ cart.count }}
              </span>
            </div>

            <button
              @click="cart.close()"
              aria-label="Close cart"
              class="rounded-lg p-2 text-[#475569] transition hover:bg-[#F3F4F6] hover:text-[#0F172A] active:scale-95 dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
            >
              <X class="h-5 w-5" />
            </button>
          </div>

          <!-- Body -->
          <div class="flex-1 overflow-y-auto scrollbar-thin">

            <!-- Loading (initial fetch) -->
            <div v-if="cart.loading && cart.items.length === 0" class="p-5 space-y-4">
              <div
                v-for="i in 3"
                :key="i"
                class="flex animate-pulse gap-4"
              >
                <div class="h-20 w-20 shrink-0 rounded-lg bg-[#E5E7EB] dark:bg-[#1B202E]" />
                <div class="flex-1 space-y-2">
                  <div class="h-3 w-4/5 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
                  <div class="h-3 w-2/5 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
                  <div class="h-4 w-1/3 rounded bg-[#E5E7EB] dark:bg-[#1B202E]" />
                </div>
              </div>
            </div>

            <!-- Empty state -->
            <div
              v-else-if="cart.isEmpty"
              class="flex h-full flex-col items-center justify-center px-6 text-center"
            >
              <div class="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#F3F4F6] dark:bg-[#1B202E]">
                <ShoppingBag class="h-9 w-9 text-[#94A3B8] dark:text-[#64748B]" />
              </div>
              <h3 class="text-[17px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                Your cart is empty
              </h3>
              <p class="mt-1.5 max-w-[260px] text-[14px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                Add some products to get started.
              </p>
              <NuxtLink
                to="/shop"
                @click="cart.close()"
                class="mt-6 inline-flex h-10 items-center rounded-lg bg-[#2563EB] px-5 text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
              >
                Browse products
              </NuxtLink>
            </div>

            <!-- Items -->
            <ul v-else class="divide-y divide-[#F3F4F6] dark:divide-[#1B202E]">
              <li
                v-for="item in cart.items"
                :key="itemKey(item)"
                class="flex gap-4 p-5 transition"
                :class="{ 'opacity-50': updating[itemKey(item)] }"
              >
                <!-- Image -->
                <NuxtLink
                  :to="`/product/${item.id}`"
                  @click="cart.close()"
                  class="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] dark:border-[#2E3548] dark:bg-[#1B202E]"
                >
                  <img
                    :src="item.image"
                    :alt="item.name"
                    class="h-full w-full object-contain p-2"
                  />
                </NuxtLink>

                <!-- Details -->
                <div class="flex min-w-0 flex-1 flex-col">
                  <div class="flex items-start justify-between gap-3">
                    <div class="min-w-0">
                      <NuxtLink
                        :to="`/product/${item.id}`"
                        @click="cart.close()"
                        class="line-clamp-2 text-[14px] font-semibold leading-snug text-[#0F172A] transition hover:text-[#2563EB] dark:text-[#EDF1F7] dark:hover:text-[#60A5FA]"
                      >
                        {{ item.name }}
                      </NuxtLink>
                      <p
                        v-if="item.color || item.size"
                        class="mt-1 text-[12px] text-[#64748B] dark:text-[#94A3B8]"
                      >
                        <span v-if="item.color" class="capitalize">{{ item.color }}</span>
                        <span v-if="item.color && item.size" class="mx-1">·</span>
                        <span v-if="item.size">Size {{ item.size }}</span>
                      </p>

                      <!-- Price change warning -->
                      <p
                        v-if="item.priceChanged"
                        class="mt-1.5 inline-flex items-center gap-1 rounded-md bg-[#F59E0B]/10 px-1.5 py-0.5 text-[10px] font-medium text-[#F59E0B] dark:bg-[#FBBF24]/10 dark:text-[#FBBF24]"
                      >
                        <AlertCircle class="h-2.5 w-2.5" />
                        Price updated
                      </p>
                    </div>

                    <!-- Remove -->
                    <button
                      type="button"
                      :aria-label="`Remove ${item.name}`"
                      :disabled="updating[itemKey(item)]"
                      @click="removeItem(item)"
                      class="shrink-0 rounded-md p-1 text-[#94A3B8] transition hover:bg-[#F3F4F6] hover:text-[#EF4444] disabled:cursor-wait disabled:opacity-50 dark:text-[#64748B] dark:hover:bg-[#1B202E] dark:hover:text-[#F87171]"
                    >
                      <Trash2 class="h-4 w-4" />
                    </button>
                  </div>

                  <!-- Price + quantity -->
                  <div class="mt-3 flex items-center justify-between">
                    <span class="text-[15px] font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                      {{ formatPrice(item.price * item.quantity) }}
                    </span>

                    <!-- Quantity stepper -->
                    <div class="inline-flex items-center rounded-lg border border-[#E5E7EB] dark:border-[#2E3548]">
                      <button
                        type="button"
                        :disabled="item.quantity <= 1 || updating[itemKey(item)]"
                        aria-label="Decrease"
                        @click="updateQuantity(item, item.quantity - 1)"
                        class="flex h-7 w-7 items-center justify-center text-[#475569] transition hover:bg-[#F3F4F6] disabled:cursor-not-allowed disabled:opacity-40 dark:text-[#94A3B8] dark:hover:bg-[#1B202E]"
                      >
                        <Minus class="h-3 w-3" />
                      </button>
                      <span class="flex h-7 w-7 items-center justify-center border-x border-[#E5E7EB] text-[12px] font-semibold tabular-nums text-[#0F172A] dark:border-[#2E3548] dark:text-[#EDF1F7]">
                        {{ item.quantity }}
                      </span>
                      <button
                        type="button"
                        :disabled="updating[itemKey(item)] || (item.stock && item.quantity >= item.stock)"
                        aria-label="Increase"
                        @click="updateQuantity(item, item.quantity + 1)"
                        class="flex h-7 w-7 items-center justify-center text-[#475569] transition hover:bg-[#F3F4F6] disabled:cursor-not-allowed disabled:opacity-40 dark:text-[#94A3B8] dark:hover:bg-[#1B202E]"
                      >
                        <Plus class="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          <!-- Footer (only when items exist) -->
          <div
            v-if="!cart.isEmpty"
            class="shrink-0 border-t border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]"
          >
            <!-- Free shipping progress -->
            <div v-if="shippingRemaining > 0" class="mb-3">
              <div class="mb-1.5 flex items-center justify-between text-[12px]">
                <span class="text-[#64748B] dark:text-[#94A3B8]">
                  Add <strong class="text-[#0F172A] dark:text-[#EDF1F7]">{{ formatPrice(shippingRemaining) }}</strong> for free shipping
                </span>
                <span class="font-semibold tabular-nums text-[#2563EB] dark:text-[#60A5FA]">
                  {{ Math.round(shippingProgress) }}%
                </span>
              </div>
              <div class="h-1.5 overflow-hidden rounded-full bg-[#F3F4F6] dark:bg-[#1B202E]">
                <div
                  class="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] transition-all duration-500 dark:from-[#3B82F6] dark:to-[#93C5FD]"
                  :style="{ width: shippingProgress + '%' }"
                />
              </div>
            </div>

            <!-- Free shipping achieved -->
            <div
              v-else
              class="mb-3 flex items-center gap-2 rounded-lg bg-[#10B981]/10 px-3 py-2 dark:bg-[#34D399]/10"
            >
              <Truck class="h-4 w-4 shrink-0 text-[#10B981] dark:text-[#34D399]" />
              <p class="text-[12px] font-medium text-[#10B981] dark:text-[#34D399]">
                You've unlocked free shipping!
              </p>
            </div>

            <!-- Subtotal -->
            <div class="mb-1 flex items-center justify-between text-[14px] text-[#475569] dark:text-[#94A3B8]">
              <span>Subtotal</span>
              <span class="font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                {{ formatPrice(cart.subtotal) }}
              </span>
            </div>

            <p class="mb-4 text-[12px] text-[#94A3B8] dark:text-[#64748B]">
              Shipping and taxes calculated at checkout.
            </p>

            <!-- Checkout -->
            <NuxtLink
              to="/checkout"
              @click="cart.close()"
              class="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
            >
              <Lock class="h-4 w-4" />
              Checkout securely
            </NuxtLink>

            <!-- Continue shopping -->
            <button
              type="button"
              @click="cart.close()"
              class="mt-2 inline-flex h-10 w-full items-center justify-center rounded-lg text-[13px] font-medium text-[#64748B] transition hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#EDF1F7]"
            >
              Continue shopping
            </button>
          </div>
        </div>
      </Transition>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed, reactive, watch, onMounted, onBeforeUnmount } from 'vue'
import {
  ShoppingBag, X, Trash2, Minus, Plus, Lock, Truck, AlertCircle,
} from 'lucide-vue-next'

// ─── Explicit imports ──────────────────────────────────
import { useCartStore } from '@/stores/cart'
import { useCartActions } from '@/composables/actions/cart'
import { useAuthStore } from '@/stores/auth'
import { useNotify } from '@/composables/useNotify'
import { useCurrency } from '@/composables/utils/useCurrency'

// ─── Refs ──────────────────────────────────────────────
const cart = useCartStore()
const cartActions = useCartActions()
const auth = useAuthStore()
const notify = useNotify()
const { formatPrice } = useCurrency()

// ─── Local UI state ────────────────────────────────────
// Track which items are currently updating (per product+variant key)
// so we can show a subtle opacity + disable controls during network calls
const updating = reactive({})

// ─── Free shipping threshold ───────────────────────────
const FREE_SHIPPING_THRESHOLD = 50000

const shippingRemaining = computed(() =>
  Math.max(0, FREE_SHIPPING_THRESHOLD - cart.subtotal)
)

const shippingProgress = computed(() => {
  if (cart.subtotal >= FREE_SHIPPING_THRESHOLD) return 100
  return Math.min(100, (cart.subtotal / FREE_SHIPPING_THRESHOLD) * 100)
})

// ─── Item key helper ───────────────────────────────────
const itemKey = (item) =>
  `${item.id}-${item.color || ''}-${item.size || ''}`

// ─── Handlers ──────────────────────────────────────────
const updateQuantity = async (item, newQty) => {
  const key = itemKey(item)
  if (updating[key]) return
  if (newQty < 1) return

  updating[key] = true

  try {
    await cartActions.updateQuantity(item.id, newQty, item.color, item.size)
  } catch (e) {
    console.error('Update quantity failed:', e)
    notify.error('Could not update quantity')
  } finally {
    updating[key] = false
  }
}

const removeItem = async (item) => {
  const key = itemKey(item)
  if (updating[key]) return

  updating[key] = true

  try {
    await cartActions.remove(item.id, item.color, item.size)
    notify.success(`${item.name} removed from cart`)
  } catch (e) {
    console.error('Remove item failed:', e)
    notify.error('Could not remove item')
  } finally {
    updating[key] = false
  }
}

// ─── Scroll lock ───────────────────────────────────────
watch(() => cart.isOpen, (open) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = open ? 'hidden' : ''
})

// ─── Esc to close ──────────────────────────────────────
const onKey = (e) => {
  if (e.key === 'Escape' && cart.isOpen) cart.close()
}

onMounted(() => {
  document.addEventListener('keydown', onKey)

  // Fetch cart on mount if logged in and not loaded yet
  if (auth.token && cart.items.length === 0) {
    cartActions.fetchCart().catch(() => {})
  }
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKey)
  // Restore body overflow in case component unmounts while open
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: none;
}

.backdrop-enter-active {
  transition: opacity 0.2s ease-out;
}
.backdrop-leave-active {
  transition: opacity 0.18s ease-in;
}
.backdrop-enter-from,
.backdrop-leave-to {
  opacity: 0;
}

.panel-enter-active {
  transition: transform 0.38s cubic-bezier(0.32, 0.72, 0, 1);
}
.panel-leave-active {
  transition: transform 0.28s cubic-bezier(0.4, 0, 1, 1);
}
.panel-enter-from,
.panel-leave-to {
  transform: translate3d(100%, 0, 0);
}

.scrollbar-thin {
  scrollbar-width: thin;
  scrollbar-color: #E5E7EB transparent;
}
.scrollbar-thin::-webkit-scrollbar {
  width: 6px;
}
.scrollbar-thin::-webkit-scrollbar-track {
  background: transparent;
}
.scrollbar-thin::-webkit-scrollbar-thumb {
  background: #E5E7EB;
  border-radius: 3px;
}
:global(.dark) .scrollbar-thin {
  scrollbar-color: #2E3548 transparent;
}
:global(.dark) .scrollbar-thin::-webkit-scrollbar-thumb {
  background: #2E3548;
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