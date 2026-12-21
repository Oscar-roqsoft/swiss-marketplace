
<script setup>
import { ref, computed, reactive, onMounted } from 'vue'
import {
  Wallet,
  Plus,
  ArrowDownToLine,
  ArrowUpFromLine,
  TrendingUp,
  TrendingDown,
  Clock,
  X,
  ArrowRight,
  History,
  Sparkles,
  AlertCircle,
} from 'lucide-vue-next'

// ─── Store and composable imports ──────────────────────
import { useWalletStore } from '@/stores/wallet'
import { useWalletActions } from '@/composables/actions/wallet'
import { usePaymentsActions } from '@/composables/actions/payments'
import { useNotify } from '@/composables/useNotify'
import { useCurrency } from '@/composables/utils/useCurrency'

// ─── Page configuration ────────────────────────────────
definePageMeta({
  layout: 'account',
  middleware: 'auth',
})


// ─── Initialize stores and composables ─────────────────
const wallet = useWalletStore()
const walletActions = useWalletActions()
const paymentsActions = usePaymentsActions()
const notify = useNotify()

const { formatPrice } = useCurrency()

// ─── Fetch wallet on mount ─────────────────────────────
onMounted(async () => {
  try {
    const res = await walletActions.fetchWallet()

    if (!res?.success) {
      console.error('Wallet fetch failed:', res?.message)
    }
  } catch (error) {
    console.error('Wallet fetch error:', error)
  }
})

// ─── Modal state ───────────────────────────────────────
const modalOpen = ref(false)
const modalType = ref('deposit')

// ─── Deposit form ──────────────────────────────────────
const deposit = reactive({
  amount: null,
  method: 'paystack',
  processing: false,
})

const depositErrors = reactive({
  amount: '',
})

// ─── Withdrawal form ───────────────────────────────────
const withdraw = reactive({
  amount: null,
  account: '',
  bank: '',
  processing: false,
})

const withdrawErrors = reactive({
  amount: '',
  account: '',
  bank: '',
})

// ─── Transaction filter ────────────────────────────────
const txFilter = ref('all')

const filteredTransactions = computed(() => {
  if (txFilter.value === 'all') {
    return wallet.transactions
  }

  return wallet.transactions.filter(
    (transaction) => transaction.type === txFilter.value
  )
})

// ─── Preset deposit amounts ────────────────────────────
const presetAmounts = [
  5000,
  10000,
  25000,
  50000,
  100000,
]

// ─── Modal openers ─────────────────────────────────────
const openDeposit = () => {
  modalType.value = 'deposit'

  deposit.amount = null
  deposit.method = 'paystack'
  deposit.processing = false

  depositErrors.amount = ''

  modalOpen.value = true
}

const openWithdraw = () => {
  modalType.value = 'withdraw'

  withdraw.amount = null
  withdraw.account = ''
  withdraw.bank = ''
  withdraw.processing = false

  withdrawErrors.amount = ''
  withdrawErrors.account = ''
  withdrawErrors.bank = ''

  modalOpen.value = true
}

// ─── Submit deposit ────────────────────────────────────
const submitDeposit = async () => {
  depositErrors.amount = ''

  // Validate amount
  if (
    deposit.amount === null ||
    deposit.amount === '' ||
    !Number.isFinite(Number(deposit.amount)) ||
    Number(deposit.amount) < 100
  ) {
    depositErrors.amount = 'Minimum deposit is ₦100'
    return
  }

  if (Number(deposit.amount) > 10000000) {
    depositErrors.amount = 'Maximum deposit is ₦10,000,000'
    return
  }

  // Validate provider
  if (!['paystack', 'flutterwave'].includes(deposit.method)) {
    notify.error('Please select a valid payment provider')
    return
  }

  if (deposit.processing) return

  deposit.processing = true

  try {
    const res = await paymentsActions.initialize({
      purpose: 'wallet',
      provider: deposit.method,
      amount: Number(deposit.amount),
      callbackUrl: `${window.location.origin}/payment/callback?purpose=wallet`,
    })

    // Check payment initialization
    if (!res?.success || !res?.data?.payment?.authorizationUrl) {
      depositErrors.amount =
        res?.message || 'Could not start payment. Please try again.'

      deposit.processing = false
      return
    }

    // Redirect to the selected payment provider
    window.location.assign(
      res.data.payment.authorizationUrl
    )

  } catch (error) {
    console.error('Deposit initialization error:', error)

    depositErrors.amount =
      error?.message || 'Payment initialization failed. Please try again.'

    deposit.processing = false
  }
}

// ─── Submit withdrawal ─────────────────────────────────
const submitWithdraw = async () => {
  withdrawErrors.amount = ''
  withdrawErrors.account = ''
  withdrawErrors.bank = ''

  // Validate withdrawal amount
  if (
    !withdraw.amount ||
    !Number.isFinite(Number(withdraw.amount)) ||
    Number(withdraw.amount) < 500
  ) {
    withdrawErrors.amount = 'Minimum withdrawal is ₦500'
    return
  }

  if (Number(withdraw.amount) > wallet.balance) {
    withdrawErrors.amount = 'Insufficient balance'
    return
  }

  // Validate bank
  if (!withdraw.bank.trim()) {
    withdrawErrors.bank = 'Select a bank'
  }

  // Validate account number
  if (!withdraw.account.trim()) {
    withdrawErrors.account = 'Enter account number'
  } else if (!/^\d{10}$/.test(withdraw.account.trim())) {
    withdrawErrors.account = 'Enter a valid 10-digit account number'
  }

  if (Object.values(withdrawErrors).some((error) => error)) {
    return
  }

  if (withdraw.processing) return

  withdraw.processing = true

  try {
    const res = await walletActions.withdraw({
      amount: Number(withdraw.amount),
      bank: withdraw.bank,
      accountNumber: withdraw.account.trim(),
    })

    if (res?.success) {
      modalOpen.value = false

      // Refresh wallet after successful withdrawal request
      await walletActions.fetchWallet({ force: true })
    }

  } catch (error) {
    console.error('Withdrawal error:', error)
    notify.error('Withdrawal request failed. Please try again.')
  } finally {
    withdraw.processing = false
  }
}

// ─── Form submit dispatcher ────────────────────────────
const submit = () => {
  if (modalType.value === 'deposit') {
    submitDeposit()
  } else {
    submitWithdraw()
  }
}

// ─── Date formatting ───────────────────────────────────
const formatDateTime = (date) => {
  if (!date) return '—'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return '—'
  }

  return parsedDate.toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// ─── Transaction configuration ────────────────────────
const txConfig = {
  deposit: {
    label: 'Deposit',
    icon: ArrowDownToLine,
    color: '#10B981',
    sign: '+',
  },

  withdrawal: {
    label: 'Withdrawal',
    icon: ArrowUpFromLine,
    color: '#EF4444',
    sign: '−',
  },

  purchase: {
    label: 'Purchase',
    icon: TrendingDown,
    color: '#2563EB',
    sign: '−',
  },

  refund: {
    label: 'Refund',
    icon: TrendingUp,
    color: '#10B981',
    sign: '+',
  },
}

// ─── Banks ────────────────────────────────────────────
const banks = [
  'Access Bank',
  'First Bank',
  'GTBank',
  'UBA',
  'Zenith Bank',
  'Sterling Bank',
  'Union Bank',
  'Wema Bank',
  'Kuda',
  'Opay',
]
</script>


<template>
  <div class="space-y-6">

    <!-- Header -->
    <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-[24px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
          Wallet
        </h1>
        <p class="mt-1 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
          Manage your balance and transactions
        </p>
      </div>

      <div class="flex gap-2">
        <button
          type="button"
          @click="openWithdraw"
          :disabled="!wallet.hasBalance"
          class="inline-flex h-10 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 text-[13px] font-semibold text-[#0F172A] transition hover:border-[#94A3B8] disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
        >
          <ArrowUpFromLine class="h-4 w-4" />
          Withdraw
        </button>

        <button
          type="button"
          @click="openDeposit"
          class="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
        >
          <Plus class="h-4 w-4" />
          Add money
        </button>
      </div>
    </div>

    <!-- Balance hero -->
    <div class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB] p-6 sm:p-8 dark:from-[#0A1120] dark:via-[#0F2A5C] dark:to-[#1D4ED8]">
      <div class="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#60A5FA]/30 blur-3xl" />
      <div class="pointer-events-none absolute -bottom-20 -left-12 h-64 w-64 rounded-full bg-[#3B82F6]/25 blur-3xl" />

      <div class="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div class="mb-2 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-blue-100 backdrop-blur-sm">
            <Wallet class="h-3 w-3" />
            Available balance
          </div>

          <p class="text-[36px] font-bold leading-none tracking-[-0.03em] tabular-nums text-white sm:text-[44px]">
            {{ formatPrice(wallet.balance) }}
          </p>

          <p class="mt-2 text-[13px] text-blue-100/80">
            Use your wallet for faster checkout, instant refunds, and exclusive deals
          </p>
        </div>

        <div class="flex gap-3">
          <div class="rounded-xl border border-white/20 bg-white/10 p-3 backdrop-blur-md">
            <div class="flex items-center gap-2">
              <ArrowDownToLine class="h-4 w-4 text-[#34D399]" />
              <p class="text-[11px] font-semibold uppercase tracking-wider text-blue-100">Deposited</p>
            </div>
            <p class="mt-1.5 text-[16px] font-bold tabular-nums text-white">
              {{ formatPrice(wallet.totalDeposits) }}
            </p>
          </div>

          <div class="rounded-xl border border-white/20 bg-white/10 p-3 backdrop-blur-md">
            <div class="flex items-center gap-2">
              <TrendingDown class="h-4 w-4 text-[#F87171]" />
              <p class="text-[11px] font-semibold uppercase tracking-wider text-blue-100">Spent</p>
            </div>
            <p class="mt-1.5 text-[16px] font-bold tabular-nums text-white">
              {{ formatPrice(wallet.totalSpent) }}
            </p>
          </div>
        </div>
      </div>

      <div class="relative mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-[12px] text-blue-100/90">
        <span class="flex items-center gap-1.5">
          <Sparkles class="h-3.5 w-3.5 text-[#FBBF24]" />
          Faster checkout
        </span>
        <span class="flex items-center gap-1.5">
          <Sparkles class="h-3.5 w-3.5 text-[#FBBF24]" />
          Instant refunds
        </span>
        <span class="flex items-center gap-1.5">
          <Sparkles class="h-3.5 w-3.5 text-[#FBBF24]" />
          Exclusive deals
        </span>
      </div>
    </div>

    <!-- Transactions -->
    <div class="rounded-2xl border border-[#E5E7EB] bg-white dark:border-[#2E3548] dark:bg-[#121621]">
      <div class="flex flex-col gap-3 border-b border-[#F3F4F6] p-5 dark:border-[#1B202E] sm:flex-row sm:items-center sm:justify-between">
        <div class="flex items-center gap-2.5">
          <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
            <History class="h-4 w-4" />
          </div>
          <div>
            <h2 class="text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
              Transaction history
            </h2>
            <p class="text-[12px] text-[#94A3B8] dark:text-[#64748B]">
              {{ wallet.transactionCount }}
              {{ wallet.transactionCount === 1 ? 'transaction' : 'transactions' }}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5">
          <button
            v-for="f in [
              { id: 'all',        label: 'All' },
              { id: 'deposit',    label: 'Deposits' },
              { id: 'purchase',   label: 'Purchases' },
              { id: 'withdrawal', label: 'Withdrawals' },
              { id: 'refund',     label: 'Refunds' },
            ]"
            :key="f.id"
            type="button"
            @click="txFilter = f.id"
            class="rounded-full px-3 py-1.5 text-[12px] font-medium transition"
            :class="txFilter === f.id
              ? 'bg-[#2563EB] text-white dark:bg-[#3B82F6]'
              : 'bg-[#F3F4F6] text-[#475569] hover:bg-[#E5E7EB] dark:bg-[#1B202E] dark:text-[#94A3B8] dark:hover:bg-[#2E3548]'"
          >
            {{ f.label }}
          </button>
        </div>
      </div>

      <!-- Empty -->
      <div
        v-if="filteredTransactions.length === 0"
        class="flex flex-col items-center justify-center py-16 text-center"
      >
        <div class="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F3F4F6] dark:bg-[#1B202E]">
          <History class="h-6 w-6 text-[#94A3B8] dark:text-[#64748B]" />
        </div>
        <p class="text-[14px] font-medium text-[#0F172A] dark:text-[#EDF1F7]">
          {{ wallet.transactionCount === 0 ? 'No transactions yet' : 'No matching transactions' }}
        </p>
        <p class="mt-1 max-w-xs text-[13px] text-[#64748B] dark:text-[#94A3B8]">
          {{ wallet.transactionCount === 0
            ? 'Add money to your wallet to get started'
            : 'Try a different filter'
          }}
        </p>
        <button
          v-if="wallet.transactionCount === 0"
          type="button"
          @click="openDeposit"
          class="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
        >
          <Plus class="h-4 w-4" />
          Add money
        </button>
      </div>

      <!-- List -->
      <div v-else class="max-h-[480px] overflow-y-auto scrollbar-thin">
        <ul class="divide-y divide-[#F3F4F6] dark:divide-[#1B202E]">
          <li
            v-for="tx in filteredTransactions"
            :key="tx.id"
            class="flex items-center gap-3 p-4 transition hover:bg-[#F8FAFC] dark:hover:bg-[#1B202E]"
          >
            <div
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              :style="{
                backgroundColor: (txConfig[tx.type]?.color || '#64748B') + '15',
                color: txConfig[tx.type]?.color || '#64748B',
              }"
            >
              <component :is="txConfig[tx.type]?.icon || History" class="h-[18px] w-[18px]" />
            </div>

            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2">
                <p class="truncate text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  {{ tx.description }}
                </p>
                <span
                  v-if="tx.status === 'pending'"
                  class="rounded-full bg-[#F59E0B]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#F59E0B] dark:bg-[#FBBF24]/15 dark:text-[#FBBF24]"
                >
                  Pending
                </span>
                <span
                  v-else-if="tx.status === 'failed'"
                  class="rounded-full bg-[#EF4444]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#EF4444] dark:bg-[#F87171]/15 dark:text-[#F87171]"
                >
                  Failed
                </span>
              </div>
              <div class="mt-0.5 flex items-center gap-2 text-[12px] text-[#94A3B8] dark:text-[#64748B]">
                <span>{{ formatDateTime(tx.date) }}</span>
                <template v-if="tx.reference">
                  <span>·</span>
                  <span class="tabular-nums">{{ tx.reference }}</span>
                </template>
              </div>
            </div>

            <p
              class="shrink-0 text-[15px] font-bold tabular-nums"
              :style="{ color: txConfig[tx.type]?.color || '#64748B' }"
            >
              {{ txConfig[tx.type]?.sign || '' }}{{ formatPrice(tx.amount) }}
            </p>
          </li>
        </ul>
      </div>
    </div>

    <!-- Modal -->
    <Transition name="modal">
      <div
        v-if="modalOpen"
        class="fixed inset-0 z-[100] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
      >
        <div
          class="absolute inset-0 bg-black/50 backdrop-blur-sm dark:bg-black/70"
          @click="modalOpen = false"
        />

        <div
          class="relative max-h-[90vh] w-full max-w-[480px] overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-[#121621]"
        >
          <!-- Header -->
          <div class="sticky top-0 z-10 flex items-center justify-between border-b border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]">
            <div>
              <h2 class="text-[17px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
                {{ modalType === 'deposit' ? 'Add money' : 'Withdraw funds' }}
              </h2>
              <p class="mt-0.5 text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                {{ modalType === 'deposit'
                  ? 'Top up your wallet balance'
                  : `Available: ${formatPrice(wallet.balance)}`
                }}
              </p>
            </div>
            <button
              type="button"
              @click="modalOpen = false"
              aria-label="Close"
              class="rounded-lg p-2 text-[#475569] transition hover:bg-[#F3F4F6] dark:text-[#94A3B8] dark:hover:bg-[#1B202E]"
            >
              <X class="h-5 w-5" />
            </button>
          </div>

          <!-- Deposit form -->
          
            <form
            v-if="modalType === 'deposit'"
            @submit.prevent="submit"
            class="space-y-6 p-5"
            >
            <!-- Amount -->
            <div>
                <div class="mb-2 flex items-center justify-between">
                <label class="text-sm font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    Deposit amount
                </label>
                <span class="text-[11px] text-[#94A3B8]">NGN · Nigerian Naira</span>
                </div>

                <div
                class="relative overflow-hidden rounded-xl border bg-white transition dark:bg-[#121621]"
                :class="depositErrors.amount
                    ? 'border-red-500'
                    : 'border-[#E5E7EB] focus-within:border-blue-500 dark:border-[#2E3548]'"
                >
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-[#94A3B8]">
                    ₦
                </span>

                <input
                    v-model.number="deposit.amount"
                    type="number"
                    min="100"
                    max="10000000"
                    placeholder="0.00"
                    class="h-[76px] w-full bg-transparent pl-11 pr-4 text-3xl font-bold tracking-tight text-[#0F172A] outline-none placeholder:text-[#CBD5E1] dark:text-white dark:placeholder:text-[#475569]"
                />
                </div>

                <p
                v-if="depositErrors.amount"
                class="mt-1.5 text-xs text-red-500"
                >
                {{ depositErrors.amount }}
                </p>

                <!-- Quick amounts -->
                <div class="mt-3 grid grid-cols-4 gap-2">
                <button
                    v-for="amt in presetAmounts"
                    :key="amt"
                    type="button"
                    @click="deposit.amount = amt"
                    class="rounded-lg border px-2 py-2.5 text-xs font-semibold transition"
                    :class="deposit.amount === amt
                    ? 'border-blue-500 bg-blue-50 text-blue-600 dark:border-blue-400 dark:bg-blue-400/10 dark:text-blue-400'
                    : 'border-[#E5E7EB] text-[#64748B] hover:border-blue-300 dark:border-[#2E3548] dark:text-[#94A3B8]'"
                >
                    {{ formatPrice(amt).replace(/\.00$/, '') }}
                </button>
                </div>
            </div>

            <!-- Payment provider -->
            <div>
                <div class="mb-3">
                <h3 class="text-sm font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    Choose payment provider
                </h3>
                <p class="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                    Select how you want to securely fund your wallet.
                </p>
                </div>

                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <!-- Paystack -->
                <button
                    type="button"
                    @click="deposit.method = 'paystack'"
                    :aria-pressed="deposit.method === 'paystack'"
                    class="relative rounded-xl border p-4 text-left transition-all"
                    :class="deposit.method === 'paystack'
                    ? 'border-blue-500 bg-blue-50/70 ring-2 ring-blue-500/10 dark:border-blue-400 dark:bg-blue-400/10'
                    : 'border-[#E5E7EB] bg-white hover:border-blue-300 dark:border-[#2E3548] dark:bg-[#121621]'"
                >
                    <div class="flex items-center justify-between">
                    <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0BA4DB]/10">
                        <span class="text-lg font-black text-[#0BA4DB]">P</span>
                    </div>

                    <div
                        class="flex h-5 w-5 items-center justify-center rounded-full border"
                        :class="deposit.method === 'paystack'
                        ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-400 dark:bg-blue-400'
                        : 'border-[#CBD5E1] dark:border-[#475569]'"
                    >
                        <svg
                        v-if="deposit.method === 'paystack'"
                        viewBox="0 0 20 20"
                        fill="none"
                        class="h-3 w-3"
                        >
                        <path
                            d="m5 10 3.2 3.2L15 6.5"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                        </svg>
                    </div>
                    </div>

                    <div class="mt-4">
                    <p class="text-sm font-bold text-[#0F172A] dark:text-white">
                        Paystack
                    </p>
                    <p class="mt-1 text-[11px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                        Card, bank transfer and other supported payment options.
                    </p>
                    </div>

                    <div class="mt-3 flex items-center gap-1.5 text-[10px] font-medium text-[#16A34A]">
                    <svg viewBox="0 0 20 20" fill="none" class="h-3.5 w-3.5">
                        <path
                        d="M10 2.5 4 5v4.2c0 3.8 2.6 6.5 6 8.3 3.4-1.8 6-4.5 6-8.3V5l-6-2.5Z"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linejoin="round"
                        />
                        <path
                        d="m7.5 10 1.7 1.7 3.5-3.5"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        />
                    </svg>
                    Secure checkout
                    </div>
                </button>

                <!-- Flutterwave -->
                <button
                    type="button"
                    @click="deposit.method = 'flutterwave'"
                    :aria-pressed="deposit.method === 'flutterwave'"
                    class="relative rounded-xl border p-4 text-left transition-all"
                    :class="deposit.method === 'flutterwave'
                    ? 'border-blue-500 bg-blue-50/70 ring-2 ring-blue-500/10 dark:border-blue-400 dark:bg-blue-400/10'
                    : 'border-[#E5E7EB] bg-white hover:border-blue-300 dark:border-[#2E3548] dark:bg-[#121621]'"
                >
                    <div class="flex items-center justify-between">
                    <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10">
                        <span class="text-xl font-black text-orange-500">F</span>
                    </div>

                    <div
                        class="flex h-5 w-5 items-center justify-center rounded-full border"
                        :class="deposit.method === 'flutterwave'
                        ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-400 dark:bg-blue-400'
                        : 'border-[#CBD5E1] dark:border-[#475569]'"
                    >
                        <svg
                        v-if="deposit.method === 'flutterwave'"
                        viewBox="0 0 20 20"
                        fill="none"
                        class="h-3 w-3"
                        >
                        <path
                            d="m5 10 3.2 3.2L15 6.5"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                        </svg>
                    </div>
                    </div>

                    <div class="mt-4">
                    <p class="text-sm font-bold text-[#0F172A] dark:text-white">
                        Flutterwave
                    </p>
                    <p class="mt-1 text-[11px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                        Card, bank account and other supported payment options.
                    </p>
                    </div>

                    <div class="mt-3 flex items-center gap-1.5 text-[10px] font-medium text-[#16A34A]">
                    <svg viewBox="0 0 20 20" fill="none" class="h-3.5 w-3.5">
                        <path
                        d="M10 2.5 4 5v4.2c0 3.8 2.6 6.5 6 8.3 3.4-1.8 6-4.5 6-8.3V5l-6-2.5Z"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linejoin="round"
                        />
                        <path
                        d="m7.5 10 1.7 1.7 3.5-3.5"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        />
                    </svg>
                    Secure checkout
                    </div>
                </button>
                </div>
            </div>

            <!-- Deposit summary -->
            <div class="rounded-xl bg-[#F8FAFC] p-4 dark:bg-[#121621]">
                <div class="flex items-center justify-between">
                <span class="text-xs text-[#64748B] dark:text-[#94A3B8]">
                    Deposit amount
                </span>
                <span class="text-sm font-semibold text-[#0F172A] dark:text-white">
                    {{ deposit.amount ? formatPrice(deposit.amount) : '₦0.00' }}
                </span>
                </div>

                <div class="mt-2 flex items-center justify-between">
                <span class="text-xs text-[#64748B] dark:text-[#94A3B8]">
                    Payment provider
                </span>
                <span class="text-xs font-semibold capitalize text-[#0F172A] dark:text-white">
                    {{ deposit.method }}
                </span>
                </div>
            </div>

            <!-- Actions -->
            <div class="flex gap-3 border-t border-[#F1F5F9] pt-5 dark:border-[#2E3548]">
                <button
                type="button"
                @click="modalOpen = false"
                class="h-12 flex-1 rounded-xl border border-[#E5E7EB] text-sm font-semibold text-[#475569] transition hover:bg-[#F8FAFC] dark:border-[#2E3548] dark:text-[#CBD5E1] dark:hover:bg-[#1B202E]"
                >
                Cancel
                </button>

                <button
                type="submit"
                :disabled="deposit.processing || !deposit.amount || deposit.amount < 100"
                class="flex h-12 flex-[1.5] items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                >
                <svg
                    v-if="!deposit.processing"
                    viewBox="0 0 20 20"
                    fill="none"
                    class="h-4 w-4"
                >
                    <path
                    d="M10 4v12m-6-6h12"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    />
                </svg>

                {{ deposit.processing
                    ? 'Redirecting...'
                    : 'Continue'
                }}
                </button>
            </div>

            <p class="text-center text-[10px] text-[#94A3B8]">
                Your payment is securely processed by your selected payment provider.
            </p>
            </form>


          <!-- Withdraw form -->
          <form v-else @submit.prevent="submit" class="space-y-5 p-5">

            <div>
              <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                Amount (NGN)
              </label>
              <div class="relative">
                <span class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[15px] font-semibold text-[#94A3B8] dark:text-[#64748B]">
                  ₦
                </span>
                <input
                  v-model.number="withdraw.amount"
                  type="number"
                  :min="500"
                  :max="wallet.balance"
                  placeholder="0"
                  class="h-14 w-full rounded-lg border bg-white pl-9 pr-4 text-[20px] font-bold tabular-nums text-[#0F172A] outline-none transition placeholder:text-[#CBD5E1] focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#475569]"
                  :class="withdrawErrors.amount
                    ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                    : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'"
                />
              </div>
              <p v-if="withdrawErrors.amount" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                {{ withdrawErrors.amount }}
              </p>
              <p v-else class="mt-1 text-[11px] text-[#94A3B8] dark:text-[#64748B]">
                Minimum withdrawal: ₦500
              </p>
            </div>

            <div>
              <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                Bank
              </label>
              <select
                v-model="withdraw.bank"
                class="h-11 w-full cursor-pointer rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]"
                :class="withdrawErrors.bank
                  ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                  : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'"
              >
                <option value="">Select your bank</option>
                <option v-for="b in banks" :key="b" :value="b">{{ b }}</option>
              </select>
              <p v-if="withdrawErrors.bank" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                {{ withdrawErrors.bank }}
              </p>
            </div>

            <div>
              <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                Account number
              </label>
              <input
                v-model="withdraw.account"
                type="text"
                inputmode="numeric"
                maxlength="10"
                placeholder="0123456789"
                class="h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] tabular-nums text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]"
                :class="withdrawErrors.account
                  ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                  : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'"
              />
              <p v-if="withdrawErrors.account" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                {{ withdrawErrors.account }}
              </p>
            </div>

            <div class="flex items-start gap-2 rounded-lg bg-[#F59E0B]/10 p-3 dark:bg-[#FBBF24]/10">
              <Clock class="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B] dark:text-[#FBBF24]" />
              <p class="text-[12px] leading-relaxed text-[#0F172A] dark:text-[#EDF1F7]">
                Withdrawals are processed within 1–2 business days. You'll receive a confirmation email when funds are sent.
              </p>
            </div>

            <div class="flex justify-end gap-2 border-t border-[#F3F4F6] pt-5 dark:border-[#1B202E]">
              <button
                type="button"
                @click="modalOpen = false"
                class="inline-flex h-11 items-center rounded-lg border border-[#E5E7EB] bg-white px-5 text-[13px] font-semibold text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="withdraw.processing"
                class="inline-flex h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-6 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
              >
                {{ withdraw.processing
                  ? 'Processing…'
                  : `Withdraw ${withdraw.amount ? formatPrice(withdraw.amount) : ''}`
                }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }

.scrollbar-thin {
  scrollbar-width: thin;
  scrollbar-color: #E5E7EB transparent;
}
.scrollbar-thin::-webkit-scrollbar { width: 6px; }
.scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
.scrollbar-thin::-webkit-scrollbar-thumb { background: #E5E7EB; border-radius: 3px; }
:global(.dark) .scrollbar-thin { scrollbar-color: #2E3548 transparent; }
:global(.dark) .scrollbar-thin::-webkit-scrollbar-thumb { background: #2E3548; }
</style>