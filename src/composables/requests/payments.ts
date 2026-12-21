// composables/requests/payments.ts
import { baseURL, asyncAuthRequest } from '~/composables/utils/api'

export const initializePayment = async (payload: {
  purpose: 'order' | 'wallet'
  provider: 'paystack' | 'flutterwave' | 'opay'
  amount?: number
  orderId?: string
  callbackUrl?: string
}) =>
  asyncAuthRequest(`${baseURL}/payments/initialize`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })

export const verifyPayment = async (reference: string) =>
  asyncAuthRequest(`${baseURL}/payments/verify?reference=${encodeURIComponent(reference)}`)

export const getPaymentByReference = async (reference: string) =>
  asyncAuthRequest(`${baseURL}/payments/${reference}`)