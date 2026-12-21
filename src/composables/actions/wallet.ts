// composables/actions/wallet.ts
import { useWalletStore } from '@/stores/wallet'
import { useNotify } from '@/composables/useNotify'
import { isFresh, CACHE_TTL } from '~/composables/utils/cache'
import {
  getWallet as reqGet,
  getTransactions as reqGetTxn,
  requestWithdrawal as reqWithdraw,
} from '~/composables/requests/wallet'

export const useWalletActions = () => {
  const wallet = useWalletStore()
  const notify = useNotify()

  const fetchWallet = async (opts: { force?: boolean } = {}) => {
    if (
      !opts.force &&
      wallet.fetchedAt &&
      isFresh(wallet.fetchedAt, CACHE_TTL.wallet)
    ) {
      return { success: true, cached: true }
    }

    wallet.setLoading(true)
    const res = await reqGet()
    if (res.success) {
      const w = res.data?.wallet || {}
      wallet.setFromAPI({
        balance: w.balance || 0,
        totalDeposits: w.totalDeposits || 0,
        totalSpent: w.totalSpent || 0,
        transactions: w.transactions || [],
      })
    }
    wallet.setLoading(false)
    return res
  }

  const fetchTransactions = async (query = {}) => {
    const res = await reqGetTxn(query)
    if (res.success) wallet.setTransactions(res.data?.transactions || [])
    return res
  }

  const withdraw = async (payload: {
    amount: number
    bank: string
    accountNumber: string
  }) => {
    wallet.setLoading(true)
    const res = await reqWithdraw(payload)
    wallet.setLoading(false)

    if (res.success) {
      notify.success('Withdrawal requested')
      await fetchWallet({ force: true })
    } else {
      notify.error(res.message || 'Withdrawal failed')
    }
    return res
  }

  return { fetchWallet, fetchTransactions, withdraw }
}