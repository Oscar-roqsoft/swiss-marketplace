<script setup>
import { ref, computed, reactive, watch } from 'vue'
import {
  ChevronLeft, ChevronRight, Lock, CreditCard, Truck, Check,
  MapPin, ShieldCheck, Package, Home, Briefcase, Building2,
  Tag, X, AlertCircle, Wallet, Percent, Sparkles
} from 'lucide-vue-next'
import { useWalletStore } from '@/stores/wallet'
import { useCartStore } from '@/stores/cart'
import { useOrdersStore } from '@/stores/orders'
import { useAddressesStore } from '@/stores/addresses'
import { useAuthStore } from '@/stores/auth'

definePageMeta({ middleware: 'auth' })

const route = useRoute()
const cart = useCartStore()
const ordersStore = useOrdersStore()
const addressesStore = useAddressesStore()
const wallet = useWalletStore()
const auth = useAuthStore()

// Redirect if cart is empty
if (import.meta.client && cart.isEmpty) {
  navigateTo('/shop')
}

// ===== Steps =====
const step = ref(1)
const steps = [
  { id: 1, label: 'Shipping', icon: MapPin },
  { id: 2, label: 'Payment',  icon: CreditCard },
  { id: 3, label: 'Review',   icon: Check }
]

// ===== Shipping =====
const shipping = reactive({
  firstName: '', lastName: '',
  email: '', phone: '',
  address: '', city: '', state: '', postalCode: '',
  country: 'Nigeria',
  saveAddress: false,
  addressLabel: 'Home'
})

const shippingErrors = reactive({})

const validateShipping = () => {
  Object.keys(shippingErrors).forEach(k => delete shippingErrors[k])
  if (!shipping.firstName.trim()) shippingErrors.firstName = 'Required'
  if (!shipping.lastName.trim())  shippingErrors.lastName  = 'Required'
  if (!shipping.email.trim())     shippingErrors.email     = 'Required'
  else if (!/^\S+@\S+\.\S+$/.test(shipping.email)) shippingErrors.email = 'Invalid email'
  if (!shipping.address.trim())   shippingErrors.address   = 'Required'
  if (!shipping.city.trim())      shippingErrors.city      = 'Required'
  if (!shipping.state.trim())     shippingErrors.state     = 'Required'
  if (!shipping.postalCode.trim()) shippingErrors.postalCode = 'Required'
  return Object.keys(shippingErrors).length === 0
}

const useAddress = (addr) => {
  shipping.firstName = addr.firstName
  shipping.lastName = addr.lastName
  shipping.address = addr.address
  shipping.city = addr.city
  shipping.state = addr.state
  shipping.postalCode = addr.postalCode
  shipping.country = addr.country
  shipping.phone = addr.phone || ''
}

// ===== Payment =====
const payment = reactive({
  method: 'card',
  cardNumber: '', cardName: '', expiry: '', cvv: ''
})

const paymentErrors = reactive({})

const validatePayment = () => {
  Object.keys(paymentErrors).forEach(k => delete paymentErrors[k])
  if (payment.method === 'card') {
    const num = payment.cardNumber.replace(/\s/g, '')
    if (!num) paymentErrors.cardNumber = 'Required'
    else if (num.length < 15) paymentErrors.cardNumber = 'Invalid card number'
    if (!payment.cardName.trim()) paymentErrors.cardName = 'Required'
    if (!payment.expiry.trim())   paymentErrors.expiry   = 'Required'
    if (!payment.cvv.trim())      paymentErrors.cvv      = 'Required'
  }
  return Object.keys(paymentErrors).length === 0
}

const formatCard = (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 16)
  payment.cardNumber = v.replace(/(.{4})/g, '$1 ').trim()
}

const formatExpiry = (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 4)
  if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2)
  payment.expiry = v
}

// ===== Coupon =====
const couponCode = ref('')
const appliedCoupon = ref(null)
const couponError = ref('')

const COUPONS = {
  'SAVE10': 10,
  'WELCOME': 15,
  'EMOX20': 20
}

const applyCoupon = () => {
  const code = couponCode.value.trim().toUpperCase()
  couponError.value = ''

  if (!code) {
    couponError.value = 'Enter a coupon code'
    return
  }

  if (COUPONS[code]) {
    appliedCoupon.value = { code, discount: COUPONS[code] }
    couponCode.value = ''
  } else {
    couponError.value = 'Invalid coupon code'
  }
}

const removeCoupon = () => {
  appliedCoupon.value = null
}

// ===== Order totals (computed BEFORE payment methods so wallet can check affordability) =====
const subtotal = computed(() => cart.subtotal)
const discount = computed(() =>
  appliedCoupon.value ? Math.round(subtotal.value * appliedCoupon.value.discount / 100) : 0
)
const discountedSubtotal = computed(() => subtotal.value - discount.value)
const shippingCost = computed(() => discountedSubtotal.value >= 50000 ? 0 : 2500)
const tax = computed(() => Math.round(discountedSubtotal.value * 0.075))
const total = computed(() => discountedSubtotal.value + shippingCost.value + tax.value)

// ===== Wallet affordability =====
const canPayWithWallet = computed(() => wallet.balance >= total.value)
const walletCoversPart = computed(() => wallet.balance > 0 && wallet.balance < total.value)
const remainingAfterWallet = computed(() => Math.max(0, total.value - wallet.balance))

// ===== Payment methods — REACTIVE so wallet option appears/disappears =====
const paymentMethods = computed(() => {
  const list = []

  // Wallet first (only if balance covers total)
  if (canPayWithWallet.value) {
    list.push({
      id: 'wallet',
      label: 'Wallet balance',
      icon: Wallet,
      desc: `${formatPrice(wallet.balance)} available`,
      highlight: true
    })
  }

  // Standard methods
  list.push(
    { id: 'card',     label: 'Credit / Debit card', icon: CreditCard,  desc: 'Visa, Mastercard, Verve' },
    { id: 'transfer', label: 'Bank transfer',        icon: Building2,   desc: 'Direct bank payment' },
    { id: 'paypal',   label: 'PayPal',               icon: ShieldCheck, desc: 'Pay with your PayPal account' }
  )

  return list
})

// Auto-select wallet if it's the only one that makes sense
watch(canPayWithWallet, (can) => {
  if (can && payment.method !== 'wallet') {
    payment.method = 'wallet'
  } else if (!can && payment.method === 'wallet') {
    payment.method = 'card'
  }
}, { immediate: true })

// ===== Step navigation =====
const goToStep = (n) => {
  if (n > 1 && !validateShipping()) return
  if (n > 2 && !validatePayment()) return
  step.value = n
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const nextStep = () => goToStep(step.value + 1)
const prevStep = () => {
  step.value = Math.max(1, step.value - 1)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// ===== Place order =====
const isPlacing = ref(false)

const placeOrder = async () => {
  isPlacing.value = true
  try {
    await new Promise(r => setTimeout(r, 1500))

    const orderId = 'EMX-' + Math.floor(100000 + Math.random() * 900000)

    // ===== If paying with wallet, deduct =====
    if (payment.method === 'wallet') {
      const ok = wallet.payForOrder(total.value, orderId)
      if (!ok) {
        paymentErrors.cardNumber = 'Wallet payment failed — insufficient balance'
        isPlacing.value = false
        return
      }
    }

    // Save address if requested
    if (shipping.saveAddress) {
      addressesStore.add({
        label: shipping.addressLabel,
        firstName: shipping.firstName,
        lastName: shipping.lastName,
        address: shipping.address,
        city: shipping.city,
        state: shipping.state,
        postalCode: shipping.postalCode,
        country: shipping.country,
        phone: shipping.phone
      })
    }

    // Save order
    ordersStore.add({
      id: orderId,
      date: new Date().toISOString(),
      status: 'processing',
      items: cart.items.map(i => ({ ...i })),
      subtotal: subtotal.value,
      shipping: shippingCost.value,
      tax: tax.value,
      total: total.value,
      address: {
        firstName: shipping.firstName,
        lastName: shipping.lastName,
        address: shipping.address,
        city: shipping.city,
        state: shipping.state,
        postalCode: shipping.postalCode,
        country: shipping.country,
        phone: shipping.phone
      },
      paymentMethod: paymentMethods.value.find(m => m.id === payment.method)?.label || 'Card'
    })

    cart.clear()
    await navigateTo({
      path: '/order-success',
      query: { id: orderId, email: shipping.email }
    })
  } catch (e) {
    console.error(e)
    isPlacing.value = false
  }
}

// ===== Pre-fill from user =====
watch(auth.user, (user) => {
  if (user && !shipping.email) {
    shipping.email = user.email || ''
    const parts = (user.name || '').split(' ')
    shipping.firstName = parts[0] || ''
    shipping.lastName = parts.slice(1).join(' ') || ''
  }
}, { immediate: true })

// Auto-fill default address if exists
if (addressesStore.defaultAddress) {
  useAddress(addressesStore.defaultAddress)
}
</script>

<template>
  <div class="min-h-screen bg-[#F7F8FA] px-4 py-8 sm:px-6 lg:px-10 lg:py-10 dark:bg-[#080B14]">
    <div class="mx-auto max-w-[1200px]">

      <!-- Breadcrumb -->
      <nav class="mb-6 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
        <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
        <ChevronRight class="h-3.5 w-3.5" />
        <NuxtLink to="/cart" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Cart</NuxtLink>
        <ChevronRight class="h-3.5 w-3.5" />
        <span class="text-[#0F172A] dark:text-[#EDF1F7]">Checkout</span>
      </nav>

      <!-- Back -->
      <NuxtLink
        to="/shop"
        class="mb-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#64748B] transition hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#EDF1F7]"
      >
        <ChevronLeft class="h-4 w-4" />
        Continue shopping
      </NuxtLink>

      <!-- Title -->
      <div class="mb-8">
        <h1 class="text-[28px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
          Checkout
        </h1>
        <p class="mt-1.5 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
          Complete your order in just a few steps
        </p>
      </div>

      <!-- ===== Steps indicator ===== -->
      <div class="mb-8 rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]">
        <div class="flex items-center">
          <template v-for="(s, i) in steps" :key="s.id">
            <div class="flex items-center gap-2.5">
              <div
                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold transition"
                :class="step > s.id
                  ? 'bg-[#10B981] text-white dark:bg-[#34D399] dark:text-[#080B14]'
                  : step === s.id
                    ? 'bg-[#2563EB] text-white dark:bg-[#3B82F6]'
                    : 'bg-[#F3F4F6] text-[#94A3B8] dark:bg-[#1B202E] dark:text-[#64748B]'"
              >
                <Check v-if="step > s.id" class="h-4 w-4" stroke-width="3" />
                <component :is="s.icon" v-else class="h-4 w-4" />
              </div>
              <span
                class="hidden text-[14px] font-semibold sm:inline"
                :class="step >= s.id
                  ? 'text-[#0F172A] dark:text-[#EDF1F7]'
                  : 'text-[#94A3B8] dark:text-[#64748B]'"
              >
                {{ s.label }}
              </span>
            </div>
            <div
              v-if="i < steps.length - 1"
              class="mx-3 h-px flex-1 sm:mx-4"
              :class="step > s.id
                ? 'bg-[#10B981] dark:bg-[#34D399]'
                : 'bg-[#E5E7EB] dark:bg-[#2E3548]'"
            />
          </template>
        </div>
      </div>

      <!-- ===== Two-column layout ===== -->
      <div class="grid gap-6 lg:grid-cols-[1fr_380px]">

        <!-- ===== LEFT: Steps ===== -->
        <div>

          <!-- ============ STEP 1: SHIPPING ============ -->
          <div
            v-if="step === 1"
            class="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-7 dark:border-[#2E3548] dark:bg-[#121621]"
          >
            <div class="mb-6">
              <h2 class="text-[18px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
                Shipping information
              </h2>
              <p class="mt-1 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                Where should we deliver your order?
              </p>
            </div>

            <!-- Saved addresses -->
            <div v-if="addressesStore.count > 0" class="mb-6">
              <p class="mb-2.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B]">
                Use a saved address
              </p>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="addr in addressesStore.addresses"
                  :key="addr.id"
                  type="button"
                  @click="useAddress(addr)"
                  class="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-2 text-[12px] font-medium text-[#0F172A] transition hover:border-[#2563EB] hover:bg-[#2563EB]/5 hover:text-[#2563EB] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
                >
                  <Home v-if="addr.label === 'Home'" class="h-3.5 w-3.5" />
                  <Briefcase v-else-if="addr.label === 'Work'" class="h-3.5 w-3.5" />
                  <Building2 v-else class="h-3.5 w-3.5" />
                  {{ addr.label }} · {{ addr.city }}
                  <span v-if="addr.isDefault" class="ml-1 rounded-full bg-[#2563EB] px-1.5 py-0.5 text-[9px] font-bold text-white dark:bg-[#3B82F6]">
                    DEFAULT
                  </span>
                </button>
              </div>
            </div>

            <div class="space-y-4">

              <!-- Name row -->
              <div class="grid gap-4 sm:grid-cols-2">
                <div>
                  <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    First name
                  </label>
                  <input
                    v-model="shipping.firstName"
                    type="text"
                    :class="[
                      'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]',
                      shippingErrors.firstName
                        ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                        : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                    ]"
                  />
                  <p v-if="shippingErrors.firstName" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                    {{ shippingErrors.firstName }}
                  </p>
                </div>

                <div>
                  <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    Last name
                  </label>
                  <input
                    v-model="shipping.lastName"
                    type="text"
                    :class="[
                      'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]',
                      shippingErrors.lastName
                        ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                        : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                    ]"
                  />
                  <p v-if="shippingErrors.lastName" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                    {{ shippingErrors.lastName }}
                  </p>
                </div>
              </div>

              <!-- Email -->
              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  Email address
                </label>
                <input
                  v-model="shipping.email"
                  type="email"
                  placeholder="you@example.com"
                  :class="[
                    'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                    shippingErrors.email
                      ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                      : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                  ]"
                />
                <p v-if="shippingErrors.email" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                  {{ shippingErrors.email }}
                </p>
                <p class="mt-1 text-[11px] text-[#94A3B8] dark:text-[#64748B]">
                  We'll send your order confirmation here
                </p>
              </div>

              <!-- Phone -->
              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  Phone number <span class="font-normal text-[#94A3B8] dark:text-[#64748B]">(optional)</span>
                </label>
                <input
                  v-model="shipping.phone"
                  type="tel"
                  placeholder="+234 800 000 0000"
                  class="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15"
                />
              </div>

              <!-- Address -->
              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  Street address
                </label>
                <input
                  v-model="shipping.address"
                  type="text"
                  placeholder="123 Main Street, Apartment 4B"
                  :class="[
                    'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                    shippingErrors.address
                      ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                      : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                  ]"
                />
                <p v-if="shippingErrors.address" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                  {{ shippingErrors.address }}
                </p>
              </div>

              <!-- City / State / Postal -->
              <div class="grid gap-4 sm:grid-cols-3">
                <div>
                  <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    City
                  </label>
                  <input
                    v-model="shipping.city"
                    type="text"
                    :class="[
                      'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]',
                      shippingErrors.city
                        ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                        : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                    ]"
                  />
                  <p v-if="shippingErrors.city" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                    {{ shippingErrors.city }}
                  </p>
                </div>

                <div>
                  <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    State
                  </label>
                  <input
                    v-model="shipping.state"
                    type="text"
                    :class="[
                      'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]',
                      shippingErrors.state
                        ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                        : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                    ]"
                  />
                  <p v-if="shippingErrors.state" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                    {{ shippingErrors.state }}
                  </p>
                </div>

                <div>
                  <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    Postal code
                  </label>
                  <input
                    v-model="shipping.postalCode"
                    type="text"
                    :class="[
                      'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]',
                      shippingErrors.postalCode
                        ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                        : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                    ]"
                  />
                  <p v-if="shippingErrors.postalCode" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                    {{ shippingErrors.postalCode }}
                  </p>
                </div>
              </div>

              <!-- Save address -->
              <label class="flex cursor-pointer items-start gap-2.5 rounded-lg border border-[#E5E7EB] p-3.5 dark:border-[#2E3548]">
                <input
                  type="checkbox"
                  v-model="shipping.saveAddress"
                  class="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#475569] dark:bg-[#1B202E]"
                />
                <span class="text-[13px] font-medium text-[#0F172A] dark:text-[#EDF1F7]">
                  Save this address to my account for faster checkout
                </span>
              </label>
            </div>

            <!-- Footer -->
            <div class="mt-8 flex justify-end">
              <button
                type="button"
                @click="nextStep"
                class="inline-flex h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-6 text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
              >
                Continue to payment
                <ChevronRight class="h-4 w-4" />
              </button>
            </div>
          </div>

          <!-- ============ STEP 2: PAYMENT ============ -->
          <div
            v-else-if="step === 2"
            class="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-7 dark:border-[#2E3548] dark:bg-[#121621]"
          >
            <div class="mb-6">
              <h2 class="text-[18px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
                Payment method
              </h2>
              <p class="mt-1 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                All transactions are secure and encrypted
              </p>
            </div>

            <!-- ===== Wallet balance banner (if user has balance but can't cover) ===== -->
            <div
              v-if="walletCoversPart"
              class="mb-4 rounded-lg border border-[#DBEAFE] bg-[#EFF6FF] p-4 dark:border-[#1E3A8A]/50 dark:bg-[#1E3A8A]/20"
            >
              <div class="flex items-start gap-3">
                <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-white dark:bg-[#3B82F6]">
                  <Wallet class="h-4 w-4" />
                </div>
                <div class="min-w-0 flex-1">
                  <p class="text-[13px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    You have {{ formatPrice(wallet.balance) }} in your wallet
                  </p>
                  <p class="mt-0.5 text-[12px] leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    This isn't enough to cover the full amount ({{ formatPrice(total) }}). Choose another payment method, or
                    <NuxtLink to="/account/wallet" class="font-semibold text-[#2563EB] hover:underline dark:text-[#60A5FA]">
                      add more to your wallet
                    </NuxtLink>.
                  </p>
                </div>
              </div>
            </div>

            <!-- ===== Wallet covers everything — highlight ===== -->
            <div
              v-if="canPayWithWallet"
              class="mb-4 rounded-lg border border-[#10B981]/30 bg-[#10B981]/5 p-4 dark:border-[#34D399]/30 dark:bg-[#34D399]/10"
            >
              <div class="flex items-start gap-3">
                <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#10B981] text-white dark:bg-[#34D399] dark:text-[#080B14]">
                  <Sparkles class="h-4 w-4" />
                </div>
                <div class="min-w-0 flex-1">
                  <p class="text-[13px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    Your wallet covers this order
                  </p>
                  <p class="mt-0.5 text-[12px] leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    Balance: {{ formatPrice(wallet.balance) }} · Order total: {{ formatPrice(total) }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Method selector -->
            <div class="mb-6 space-y-2">
              <label
                v-for="m in paymentMethods"
                :key="m.id"
                class="relative flex cursor-pointer items-center gap-3 rounded-lg border p-3.5 transition"
                :class="payment.method === m.id
                  ? 'border-[#2563EB] bg-[#2563EB]/5 dark:border-[#3B82F6] dark:bg-[#3B82F6]/10'
                  : 'border-[#E5E7EB] hover:border-[#CBD5E1] dark:border-[#2E3548] dark:hover:border-[#475569]'"
              >
                <input type="radio" v-model="payment.method" :value="m.id" class="sr-only" />

                <!-- Recommended badge for wallet -->
                <span
                  v-if="m.id === 'wallet'"
                  class="absolute -top-2 right-3 rounded-full bg-[#10B981] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white dark:bg-[#34D399] dark:text-[#080B14]"
                >
                  Recommended
                </span>

                <div
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                  :class="payment.method === m.id
                    ? 'bg-[#2563EB] text-white dark:bg-[#3B82F6]'
                    : 'bg-[#F3F4F6] text-[#64748B] dark:bg-[#1B202E] dark:text-[#94A3B8]'"
                >
                  <component :is="m.icon" class="h-[18px] w-[18px]" />
                </div>

                <div class="min-w-0 flex-1">
                  <p class="text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    {{ m.label }}
                  </p>
                  <p class="mt-0.5 text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                    {{ m.desc }}
                  </p>
                </div>

                <div
                  class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition"
                  :class="payment.method === m.id
                    ? 'border-[#2563EB] dark:border-[#3B82F6]'
                    : 'border-[#CBD5E1] dark:border-[#475569]'"
                >
                  <div v-if="payment.method === m.id" class="h-2.5 w-2.5 rounded-full bg-[#2563EB] dark:bg-[#3B82F6]" />
                </div>
              </label>
            </div>

            <!-- ===== WALLET DETAILS (when wallet is selected) ===== -->
            <div v-if="payment.method === 'wallet'" class="space-y-4">

              <div class="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4 dark:border-[#2E3548] dark:bg-[#1B202E]">
                <div class="space-y-2.5">

                  <div class="flex items-center justify-between text-[13px]">
                    <span class="text-[#64748B] dark:text-[#94A3B8]">Wallet balance</span>
                    <span class="font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                      {{ formatPrice(wallet.balance) }}
                    </span>
                  </div>

                  <div class="flex items-center justify-between text-[13px]">
                    <span class="text-[#64748B] dark:text-[#94A3B8]">Order total</span>
                    <span class="font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                      {{ formatPrice(total) }}
                    </span>
                  </div>

                  <div class="flex items-center justify-between border-t border-[#E5E7EB] pt-2.5 dark:border-[#2E3548]">
                    <span class="text-[13px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                      Remaining balance
                    </span>
                    <span class="text-[15px] font-bold tabular-nums text-[#10B981] dark:text-[#34D399]">
                      {{ formatPrice(wallet.balance - total) }}
                    </span>
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-2 rounded-lg bg-[#F3F4F6] px-3 py-2.5 dark:bg-[#1B202E]">
                <ShieldCheck class="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
                <p class="text-[12px] text-[#475569] dark:text-[#94A3B8]">
                  Instant payment — no card details required
                </p>
              </div>
            </div>

            <!-- ===== CARD FORM ===== -->
            <div v-else-if="payment.method === 'card'" class="space-y-4">

              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  Card number
                </label>
                <input
                  :value="payment.cardNumber"
                  @input="formatCard"
                  type="text"
                  inputmode="numeric"
                  placeholder="1234 5678 9012 3456"
                  :class="[
                    'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] tabular-nums text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                    paymentErrors.cardNumber
                      ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                      : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                  ]"
                />
                <p v-if="paymentErrors.cardNumber" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                  {{ paymentErrors.cardNumber }}
                </p>
              </div>

              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  Name on card
                </label>
                <input
                  v-model="payment.cardName"
                  type="text"
                  placeholder="John Doe"
                  :class="[
                    'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                    paymentErrors.cardName
                      ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                      : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                  ]"
                />
                <p v-if="paymentErrors.cardName" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                  {{ paymentErrors.cardName }}
                </p>
              </div>

              <div class="grid gap-4 sm:grid-cols-2">
                <div>
                  <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    Expiry date
                  </label>
                  <input
                    :value="payment.expiry"
                    @input="formatExpiry"
                    type="text"
                    inputmode="numeric"
                    placeholder="MM/YY"
                    :class="[
                      'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] tabular-nums text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                      paymentErrors.expiry
                        ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                        : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                    ]"
                  />
                  <p v-if="paymentErrors.expiry" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                    {{ paymentErrors.expiry }}
                  </p>
                </div>

                <div>
                  <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    CVV
                  </label>
                  <input
                    v-model="payment.cvv"
                    type="text"
                    inputmode="numeric"
                    maxlength="4"
                    placeholder="123"
                    :class="[
                      'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] tabular-nums text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                      paymentErrors.cvv
                        ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                        : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                    ]"
                  />
                  <p v-if="paymentErrors.cvv" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                    {{ paymentErrors.cvv }}
                  </p>
                </div>
              </div>

              <div class="flex items-center gap-2 rounded-lg bg-[#F3F4F6] px-3 py-2.5 dark:bg-[#1B202E]">
                <ShieldCheck class="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
                <p class="text-[12px] text-[#475569] dark:text-[#94A3B8]">
                  Your payment information is encrypted end-to-end
                </p>
              </div>
            </div>

            <!-- ===== NON-CARD / NON-WALLET ===== -->
            <div
              v-else
              class="rounded-lg border border-dashed border-[#E5E7EB] p-6 text-center dark:border-[#2E3548]"
            >
              <p class="text-[14px] text-[#64748B] dark:text-[#94A3B8]">
                You'll be redirected to complete payment after placing the order.
              </p>
            </div>

            <!-- Footer -->
            <div class="mt-8 flex justify-between">
              <button
                type="button"
                @click="prevStep"
                class="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-5 text-[14px] font-medium text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
              >
                <ChevronLeft class="h-4 w-4" />
                Back
              </button>
              <button
                type="button"
                @click="nextStep"
                class="inline-flex h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-6 text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
              >
                Review order
                <ChevronRight class="h-4 w-4" />
              </button>
            </div>
          </div>

          <!-- ============ STEP 3: REVIEW ============ -->
          <div
            v-else
            class="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-7 dark:border-[#2E3548] dark:bg-[#121621]"
          >
            <div class="mb-6">
              <h2 class="text-[18px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
                Review your order
              </h2>
              <p class="mt-1 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                Please confirm all details before placing your order
              </p>
            </div>

            <!-- Shipping summary -->
            <div class="mb-4 rounded-lg border border-[#E5E7EB] p-4 dark:border-[#2E3548]">
              <div class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <p class="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B]">
                    Ship to
                  </p>
                  <p class="mt-1.5 text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    {{ shipping.firstName }} {{ shipping.lastName }}
                  </p>
                  <p class="text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                    {{ shipping.address }}
                  </p>
                  <p class="text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                    {{ shipping.city }}, {{ shipping.state }} {{ shipping.postalCode }}
                  </p>
                  <p class="text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                    {{ shipping.country }}
                  </p>
                  <p class="mt-1 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                    {{ shipping.email }}
                  </p>
                </div>
                <button
                  type="button"
                  @click="goToStep(1)"
                  class="shrink-0 text-[13px] font-semibold text-[#2563EB] transition hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#3B82F6]"
                >
                  Edit
                </button>
              </div>
            </div>

            <!-- Payment summary -->
            <div class="mb-4 rounded-lg border border-[#E5E7EB] p-4 dark:border-[#2E3548]">
              <div class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <p class="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B]">
                    Payment
                  </p>
                  <p class="mt-1.5 text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    {{ paymentMethods.find(m => m.id === payment.method)?.label }}
                  </p>
                  <p v-if="payment.method === 'card'" class="text-[13px] tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                    •••• •••• •••• {{ payment.cardNumber.replace(/\s/g, '').slice(-4) }}
                  </p>
                  <p v-else-if="payment.method === 'wallet'" class="text-[13px] tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                    Balance after payment: {{ formatPrice(wallet.balance - total) }}
                  </p>
                </div>
                <button
                  type="button"
                  @click="goToStep(2)"
                  class="shrink-0 text-[13px] font-semibold text-[#2563EB] transition hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#3B82F6]"
                >
                  Edit
                </button>
              </div>
            </div>

            <!-- Items -->
            <div class="mb-6">
              <p class="mb-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B]">
                Items ({{ cart.count }})
              </p>
              <ul class="divide-y divide-[#F3F4F6] dark:divide-[#1B202E]">
                <li
                  v-for="item in cart.items"
                  :key="`${item.id}-${item.color}-${item.size}`"
                  class="flex items-center gap-3 py-3"
                >
                  <div class="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] dark:border-[#2E3548] dark:bg-[#1B202E]">
                    <img :src="item.image" :alt="item.name" class="h-full w-full object-contain p-1.5" />
                  </div>
                  <div class="min-w-0 flex-1">
                    <p class="line-clamp-1 text-[14px] font-medium text-[#0F172A] dark:text-[#EDF1F7]">
                      {{ item.name }}
                    </p>
                    <p class="text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                      Qty {{ item.quantity }}
                      <template v-if="item.color"> · {{ item.color }}</template>
                      <template v-if="item.size"> · Size {{ item.size }}</template>
                    </p>
                  </div>
                  <span class="text-[14px] font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                    {{ formatPrice(item.price * item.quantity) }}
                  </span>
                </li>
              </ul>
            </div>

            <!-- Footer -->
            <div class="flex flex-col-reverse gap-3 border-t border-[#F3F4F6] pt-6 dark:border-[#1B202E] sm:flex-row sm:justify-between">
              <button
                type="button"
                @click="prevStep"
                class="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-5 text-[14px] font-medium text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
              >
                <ChevronLeft class="h-4 w-4" />
                Back
              </button>
              <button
                type="button"
                :disabled="isPlacing"
                @click="placeOrder"
                class="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
              >
                <Lock class="h-4 w-4" />
                {{ isPlacing ? 'Placing order…' : `Place order · ${formatPrice(total)}` }}
              </button>
            </div>
          </div>
        </div>

        <!-- ===== RIGHT: Order summary ===== -->
        <aside class="lg:sticky lg:top-[140px] lg:self-start">
          <div class="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]">

            <h3 class="mb-4 text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
              Order summary
            </h3>

            <!-- Items -->
            <ul class="mb-4 max-h-[240px] space-y-3 overflow-y-auto scrollbar-thin">
              <li
                v-for="item in cart.items"
                :key="`${item.id}-${item.color}-${item.size}`"
                class="flex items-center gap-3"
              >
                <div class="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] dark:border-[#2E3548] dark:bg-[#1B202E]">
                  <img :src="item.image" :alt="item.name" class="h-full w-full object-contain p-1" />
                  <span
                    v-if="item.quantity > 1"
                    class="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0F172A] px-1 text-[10px] font-bold tabular-nums text-white dark:bg-[#EDF1F7] dark:text-[#0F172A]"
                  >
                    {{ item.quantity }}
                  </span>
                </div>
                <div class="min-w-0 flex-1">
                  <p class="line-clamp-1 text-[13px] font-medium text-[#0F172A] dark:text-[#EDF1F7]">
                    {{ item.name }}
                  </p>
                  <p class="text-[11px] text-[#94A3B8] dark:text-[#64748B]">
                    {{ formatPrice(item.price) }}
                  </p>
                </div>
                <span class="text-[13px] font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                  {{ formatPrice(item.price * item.quantity) }}
                </span>
              </li>
            </ul>

            <!-- Coupon -->
            <div class="mb-4 border-t border-[#E5E7EB] pt-4 dark:border-[#2E3548]">
              <template v-if="appliedCoupon">
                <div class="flex items-center justify-between rounded-lg bg-[#10B981]/10 px-3 py-2.5 dark:bg-[#34D399]/10">
                  <div class="flex items-center gap-2">
                    <Tag class="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
                    <div>
                      <p class="text-[13px] font-semibold text-[#10B981] dark:text-[#34D399]">
                        {{ appliedCoupon.code }}
                      </p>
                      <p class="text-[11px] text-[#10B981]/80 dark:text-[#34D399]/80">
                        {{ appliedCoupon.discount }}% off applied
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    @click="removeCoupon"
                    aria-label="Remove coupon"
                    class="rounded-md p-1 text-[#10B981] transition hover:bg-[#10B981]/10 dark:text-[#34D399] dark:hover:bg-[#34D399]/10"
                  >
                    <X class="h-4 w-4" />
                  </button>
                </div>
              </template>

              <template v-else>
                <label class="mb-2 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  Promo code
                </label>
                <div class="flex gap-2">
                  <div class="relative flex-1">
                    <Tag class="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
                    <input
                      v-model="couponCode"
                      type="text"
                      placeholder="Enter code"
                      class="h-10 w-full rounded-lg border border-[#E5E7EB] bg-white pl-9 pr-3 text-[13px] font-medium text-[#0F172A] outline-none transition placeholder:font-normal placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15"
                    />
                  </div>
                  <button
                    type="button"
                    @click="applyCoupon"
                    class="inline-flex h-10 items-center rounded-lg border border-[#E5E7EB] bg-white px-4 text-[13px] font-semibold text-[#0F172A] transition hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
                  >
                    Apply
                  </button>
                </div>
                <p v-if="couponError" class="mt-1.5 flex items-center gap-1 text-[11px] text-[#EF4444] dark:text-[#F87171]">
                  <AlertCircle class="h-3 w-3" />
                  {{ couponError }}
                </p>
              </template>
            </div>

            <!-- Totals -->
            <div class="space-y-2 border-t border-[#E5E7EB] pt-4 dark:border-[#2E3548]">
              <div class="flex items-center justify-between text-[13px]">
                <span class="text-[#64748B] dark:text-[#94A3B8]">Subtotal</span>
                <span class="font-medium tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                  {{ formatPrice(subtotal) }}
                </span>
              </div>

              <div v-if="discount > 0" class="flex items-center justify-between text-[13px]">
                <span class="flex items-center gap-1 text-[#10B981] dark:text-[#34D399]">
                  <Percent class="h-3 w-3" />
                  Discount ({{ appliedCoupon?.code }})
                </span>
                <span class="font-semibold tabular-nums text-[#10B981] dark:text-[#34D399]">
                  −{{ formatPrice(discount) }}
                </span>
              </div>

              <div class="flex items-center justify-between text-[13px]">
                <span class="text-[#64748B] dark:text-[#94A3B8]">Shipping</span>
                <span class="font-medium tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                  {{ shippingCost === 0 ? 'Free' : formatPrice(shippingCost) }}
                </span>
              </div>

              <div class="flex items-center justify-between text-[13px]">
                <span class="text-[#64748B] dark:text-[#94A3B8]">Tax (7.5%)</span>
                <span class="font-medium tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                  {{ formatPrice(tax) }}
                </span>
              </div>

              <div class="flex items-center justify-between border-t border-[#E5E7EB] pt-3 dark:border-[#2E3548]">
                <span class="text-[15px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">Total</span>
                <span class="text-[18px] font-bold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                  {{ formatPrice(total) }}
                </span>
              </div>
            </div>

            <!-- Free shipping hint -->
            <div
              v-if="shippingCost > 0"
              class="mt-4 flex items-center gap-2 rounded-lg bg-[#F59E0B]/10 px-3 py-2.5 dark:bg-[#FBBF24]/10"
            >
              <Truck class="h-4 w-4 shrink-0 text-[#F59E0B] dark:text-[#FBBF24]" />
              <p class="text-[12px] leading-snug text-[#0F172A] dark:text-[#EDF1F7]">
                Add <strong class="tabular-nums">{{ formatPrice(50000 - discountedSubtotal) }}</strong> more for free shipping
              </p>
            </div>

            <!-- Wallet hint -->
            <div
              v-if="wallet.hasBalance && !canPayWithWallet"
              class="mt-4 flex items-start gap-2 rounded-lg bg-[#EFF6FF] px-3 py-2.5 dark:bg-[#1E3A8A]/20"
            >
              <Wallet class="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" />
              <p class="text-[12px] leading-snug text-[#0F172A] dark:text-[#EDF1F7]">
                Wallet balance: <strong class="tabular-nums">{{ formatPrice(wallet.balance) }}</strong>
                —
                <NuxtLink to="/account/wallet" class="font-semibold text-[#2563EB] hover:underline dark:text-[#60A5FA]">
                  add {{ formatPrice(remainingAfterWallet) }} more
                </NuxtLink>
                to pay with wallet
              </p>
            </div>

            <!-- Security -->
            <div class="mt-4 flex items-center gap-2 rounded-lg bg-[#F3F4F6] px-3 py-2.5 dark:bg-[#1B202E]">
              <ShieldCheck class="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
              <p class="text-[12px] text-[#475569] dark:text-[#94A3B8]">
                Secure 256-bit SSL encrypted checkout
              </p>
            </div>
          </div>
        </aside>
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