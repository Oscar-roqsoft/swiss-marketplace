
<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import {
  Check,
  X,
  Clock,
  RefreshCw,
  AlertCircle,
} from 'lucide-vue-next'

import { useRoute } from 'vue-router'
import { usePaymentCallback } from '~/composables/usePaymentCallback'
import { useNotify } from '@/composables/useNotify'
import { useCurrency } from '@/composables/utils/useCurrency'

definePageMeta({
  layout:'blank',
  middleware: 'auth',
})

const route = useRoute()
const notify = useNotify()
const callback = usePaymentCallback()
const { formatPrice } = useCurrency()

// State
const status = ref('verifying')
const message = ref('')
const payment = ref(null)
const retries = ref(0)
const isChecking = ref(false)

// Timer management
let retryTimer = null
let redirectTimer = null
let isPageActive = true

// URL parameters
const reference = computed(() => {
  return callback.extractReference(route.query)
})

const orderId = computed(() => {
  return String(route.query.orderId || '')
})

const email = computed(() => {
  return String(route.query.email || '')
})

const purpose = computed(() => {
  if (payment.value?.purpose) {
    return payment.value.purpose
  }

  if (route.query.purpose) {
    return String(route.query.purpose)
  }

  return 'order'
})

// Clear active timers
const clearTimers = () => {
  if (retryTimer) {
    clearTimeout(retryTimer)
    retryTimer = null
  }

  if (redirectTimer) {
    clearTimeout(redirectTimer)
    redirectTimer = null
  }
}

// Redirect after successful payment
const redirectAfterPayment = (verifiedPayment) => {
  redirectTimer = setTimeout(() => {
    if (!isPageActive) return

    if (purpose.value === 'wallet') {
      navigateTo('/account/wallet')
      return
    }

    navigateTo({
      path: '/order-success',
      query: {
        id:
          verifiedPayment?.order?.orderNumber ||
          orderId.value ||
          verifiedPayment?.order?.id ||
          '',
        email: email.value,
      },
    })
  }, 1500)
}

// Verify payment
const verifyPayment = async () => {
  if (isChecking.value || !isPageActive) return

  clearTimers()

  if (!reference.value) {
    status.value = 'failed'
    message.value = 'Payment reference is missing from the callback URL.'
    return
  }

  isChecking.value = true
  status.value = 'verifying'
  message.value = ''

  try {
    const res = await callback.verify(reference.value)

    if (!isPageActive) return

    if (!res) {
      throw new Error('Unable to verify your payment.')
    }

    status.value = res.status || 'failed'
    payment.value = res.payment || null
    message.value = res.message || ''

    if (res.status === 'success') {
      const auth = useAuthStore()

      auth.load()
      
      notify.success('Payment confirmed')
      redirectAfterPayment(res.payment)
      return
    }

    if (res.status === 'pending') {
      if (retries.value < 3) {
        retries.value++

        retryTimer = setTimeout(() => {
          verifyPayment()
        }, 2000)
      } else {
        message.value =
          res.message ||
          'Your payment is still being processed. Please check again.'
      }

      return
    }

    if (res.status === 'failed') {
      message.value =
        res.message ||
        'Your payment could not be confirmed.'
    }
  } catch (error) {
    console.error('Payment verification error:', error)

    if (!isPageActive) return

    status.value = 'failed'
    message.value =
      error?.message ||
      'An error occurred while verifying your payment. Please try again.'
  } finally {
    isChecking.value = false
  }
}

// Manual retry
const retry = async () => {
  if (isChecking.value) return

  clearTimers()
  retries.value = 0

  await verifyPayment()
}

// Initial verification
onMounted(() => {
  verifyPayment()
})

// Cleanup
onBeforeUnmount(() => {
  isPageActive = false
  clearTimers()
})
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-[#F7F8FA] px-4 py-8 dark:bg-[#080B14]">
    <div class="w-full max-w-md">
      <div class="rounded-2xl border border-[#E5E7EB] bg-white p-8 text-center dark:border-[#2E3548] dark:bg-[#121621]">

        <!-- VERIFYING -->
        <template v-if="status === 'verifying'">
          <div class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#2563EB]/10 dark:bg-[#3B82F6]/15">
            <div class="h-10 w-10 animate-spin rounded-full border-[3px] border-[#E5E7EB] border-t-[#2563EB] dark:border-[#2E3548] dark:border-t-[#3B82F6]" />
          </div>

          <h1 class="text-[22px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
            Verifying your payment
          </h1>

          <p class="mt-2 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
            Please wait while we confirm your transaction with the payment provider…
          </p>

          <div v-if="retries > 0" class="mt-5 flex items-center justify-center gap-1.5 text-[12px] text-[#94A3B8] dark:text-[#64748B]">
            <Clock class="h-3.5 w-3.5" />
            Attempt {{ retries + 1 }} of 4
          </div>
        </template>

        <!-- SUCCESS -->
        <template v-else-if="status === 'success'">
          <div class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#10B981]/10 dark:bg-[#34D399]/10">
            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-[#10B981] dark:bg-[#34D399]">
              <Check class="h-6 w-6 text-white dark:text-[#080B14]" stroke-width="3" />
            </div>
          </div>

          <h1 class="text-[22px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
            Payment successful!
          </h1>

          <p class="mt-2 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
            <template v-if="purpose === 'wallet'">
              Your wallet has been credited. Redirecting you now…
            </template>
            <template v-else>
              Your order has been confirmed. Redirecting you now…
            </template>
          </p>

          <!-- Payment summary -->
          <div v-if="payment" class="mx-auto mt-6 max-w-sm rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4 text-left dark:border-[#2E3548] dark:bg-[#1B202E]">
            <div class="flex items-center justify-between py-1">
              <span class="text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                Amount paid
              </span>

              <span class="text-[13px] font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
                {{ formatPrice(payment.amount) }}
              </span>
            </div>

            <div class="flex items-center justify-between py-1">
              <span class="text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                Reference
              </span>

              <span class="text-[12px] font-mono text-[#475569] dark:text-[#94A3B8]">
                {{ payment.reference }}
              </span>
            </div>

            <div class="flex items-center justify-between py-1">
              <span class="text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                Provider
              </span>

              <span class="text-[12px] font-semibold capitalize text-[#0F172A] dark:text-[#EDF1F7]">
                {{ payment.provider }}
              </span>
            </div>
          </div>

          <div class="mt-6 flex items-center justify-center gap-2 text-[12px] text-[#94A3B8] dark:text-[#64748B]">
            <RefreshCw class="h-3 w-3 animate-spin" />
            Redirecting…
          </div>
        </template>

        <!-- PENDING -->
        <template v-else-if="status === 'pending'">
          <div class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F59E0B]/10 dark:bg-[#FBBF24]/10">
            <Clock class="h-8 w-8 text-[#F59E0B] dark:text-[#FBBF24]" />
          </div>

          <h1 class="text-[22px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
            Payment pending
          </h1>

          <p class="mt-2 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
            Your payment is still being processed. This can take a moment. We'll keep checking.
          </p>

          <button
            type="button"
            @click="retry"
            :disabled="isChecking"
            class="mt-6 inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
          >
            <RefreshCw class="h-4 w-4" />
            Check again
          </button>
        </template>

        <!-- FAILED -->
        <template v-else>
          <div class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#EF4444]/10 dark:bg-[#F87171]/10">
            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-[#EF4444] dark:bg-[#F87171]">
              <X class="h-6 w-6 text-white" stroke-width="3" />
            </div>
          </div>

          <h1 class="text-[22px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
            Payment failed
          </h1>

          <p class="mt-2 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
            {{ message || 'Your payment could not be confirmed. Please try again or use a different payment method.' }}
          </p>

          <div v-if="reference" class="mx-auto mt-5 max-w-sm rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/5 p-3 dark:border-[#F87171]/30 dark:bg-[#F87171]/10">
            <div class="flex items-start gap-2 text-left">
              <AlertCircle class="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444] dark:text-[#F87171]" />

              <div class="min-w-0">
                <p class="text-[12px] font-semibold text-[#EF4444] dark:text-[#F87171]">
                  Reference for support
                </p>

                <p class="mt-0.5 truncate text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">
                  {{ reference }}
                </p>
              </div>
            </div>
          </div>

          <div class="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              @click="retry"
              :disabled="isChecking"
              class="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] disabled:opacity-60 dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
            >
              <RefreshCw class="h-4 w-4" />
              Try again
            </button>

            <NuxtLink
              to="/checkout"
              class="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 text-[13px] font-semibold text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
            >
              Back to checkout
            </NuxtLink>
          </div>

          <p class="mt-6 text-[12px] text-[#94A3B8] dark:text-[#64748B]">
            Need help?

            <NuxtLink
              to="/contact"
              class="font-semibold text-[#2563EB] hover:underline dark:text-[#60A5FA]"
            >
              Contact support
            </NuxtLink>
          </p>
        </template>
      </div>
    </div>
  </div>
</template>

