// stores/wallet.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface WalletTransaction {
  id: string
  type: 'deposit' | 'withdrawal' | 'purchase' | 'refund'
  amount: number
  currency: string
  status: 'pending' | 'completed' | 'failed'
  description: string
  reference: string
  date: string
}

export const useWalletStore = defineStore('wallet', () => {
  const balance = ref(0)
  const totalDeposits = ref(0)
  const totalSpent = ref(0)
  const transactions = ref<WalletTransaction[]>([])
  const loading = ref(false)
  const fetchedAt = ref(0)

  const hasBalance = computed(() => balance.value > 0)
  const transactionCount = computed(() => transactions.value.length)
  const canAfford = (amount: number) => balance.value >= amount


  const setFromAPI = (data: any) => {
    balance.value = data.balance
    totalDeposits.value = data.totalDeposits
    totalSpent.value = data.totalSpent
    transactions.value = data.transactions
    fetchedAt.value = Date.now()
  }

  const setTransactions = (list: WalletTransaction[]) => { transactions.value = list }
  const setLoading = (v: boolean) => { loading.value = v }

  return {
    balance, totalDeposits, totalSpent, transactions, loading,
    hasBalance, transactionCount, canAfford,
    setFromAPI, setTransactions, setLoading,fetchedAt
  }
})