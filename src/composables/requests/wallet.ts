// composables/requests/wallet.ts
import { baseURL, asyncAuthRequest } from '~/composables/utils/api'

export const getWallet = async () =>
  asyncAuthRequest(`${baseURL}/wallet`)

export const getTransactions = async (query: { type?: string; page?: number; limit?: number } = {}) => {
  const params = new URLSearchParams()
  Object.entries(query).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') params.append(k, String(v))
  })
  const qs = params.toString()
  return asyncAuthRequest(`${baseURL}/wallet/transactions${qs ? `?${qs}` : ''}`)
}

export const requestWithdrawal = async (payload: {
  amount: number
  bank: string
  accountNumber: string
}) =>
  asyncAuthRequest(`${baseURL}/wallet/withdraw`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })