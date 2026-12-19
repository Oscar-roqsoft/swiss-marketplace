// stores/wallet.ts
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export interface WalletTransaction {
  id: string
  type: 'deposit' | 'withdrawal' | 'purchase' | 'refund'
  amount: number                    // always positive, direction from type
  currency: string                  // 'NGN' (base)
  status: 'completed' | 'pending' | 'failed'
  description: string
  reference?: string                // external reference (payment ID, order ID, etc.)
  date: string                      // ISO
}

const STORAGE_KEY = 'emox-wallet'

export const useWalletStore = defineStore('wallet', () => {

  // ===== State =====
  const balance = ref<number>(0)              // base currency (NGN)
  const transactions = ref<WalletTransaction[]>([])

  // ===== Getters =====
  const hasBalance = computed(() => balance.value > 0)
  const transactionCount = computed(() => transactions.value.length)

  const totalDeposits = computed(() =>
    transactions.value
      .filter(t => t.type === 'deposit' && t.status === 'completed')
      .reduce((s, t) => s + t.amount, 0)
  )

  const totalSpent = computed(() =>
    transactions.value
      .filter(t => t.type === 'purchase' && t.status === 'completed')
      .reduce((s, t) => s + t.amount, 0)
  )

  const recentTransactions = computed(() => transactions.value.slice(0, 5))

  // ===== Actions =====
  function deposit(amount: number, description = 'Wallet top-up', reference?: string) {
    if (amount <= 0) return
    balance.value += amount
    transactions.value.unshift({
      id: `TXN-${Date.now()}`,
      type: 'deposit',
      amount,
      currency: 'NGN',
      status: 'completed',
      description,
      reference,
      date: new Date().toISOString()
    })
  }

  function withdraw(amount: number, description = 'Withdrawal', reference?: string) {
    if (amount <= 0 || amount > balance.value) return false
    balance.value -= amount
    transactions.value.unshift({
      id: `TXN-${Date.now()}`,
      type: 'withdrawal',
      amount,
      currency: 'NGN',
      status: 'completed',
      description,
      reference,
      date: new Date().toISOString()
    })
    return true
  }

  function payForOrder(amount: number, orderId: string) {
    if (amount <= 0 || amount > balance.value) return false
    balance.value -= amount
    transactions.value.unshift({
      id: `TXN-${Date.now()}`,
      type: 'purchase',
      amount,
      currency: 'NGN',
      status: 'completed',
      description: `Order ${orderId}`,
      reference: orderId,
      date: new Date().toISOString()
    })
    return true
  }

  function refund(amount: number, orderId: string, reason = 'Order refund') {
    if (amount <= 0) return
    balance.value += amount
    transactions.value.unshift({
      id: `TXN-${Date.now()}`,
      type: 'refund',
      amount,
      currency: 'NGN',
      status: 'completed',
      description: `${reason} — ${orderId}`,
      reference: orderId,
      date: new Date().toISOString()
    })
  }

  function canAfford(amount: number) {
    return balance.value >= amount
  }

  // ===== Persistence =====
  function load() {
    if (typeof window === 'undefined') return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const data = JSON.parse(raw)
        balance.value = data.balance ?? 0
        transactions.value = data.transactions ?? []
      }
    } catch (e) { /* ignore */ }
  }

  function save() {
    if (typeof window === 'undefined') return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        balance: balance.value,
        transactions: transactions.value
      }))
    } catch (e) { /* ignore */ }
  }

  watch([balance, transactions], save, { deep: true })
  load()

  return {
    balance,
    transactions,
    hasBalance,
    transactionCount,
    totalDeposits,
    totalSpent,
    recentTransactions,
    deposit,
    withdraw,
    payForOrder,
    refund,
    canAfford
  }
})