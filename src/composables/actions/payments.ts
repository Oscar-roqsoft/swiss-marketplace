// composables/actions/payments.ts
import {
    initializePayment as reqInit,
    verifyPayment as reqVerify,
    getPaymentByReference as reqGet,
  } from '~/composables/requests/payments'
//   import { useProductsStore } from '@/stores/payments'
  
  export const usePaymentsActions = () => {
    
    const notify = useNotify()
  
    const initialize = async (payload: {
      purpose: 'order' | 'wallet'
      provider: 'paystack' | 'flutterwave' | 'opay'
      amount?: number
      orderId?: string
      callbackUrl?: string
    }) => {
      const res = await reqInit(payload)
      if (!res.success) {
        notify.error(res.message || 'Could not start payment')
      }
      return res
    }
  
    const verify = async (reference: string) => {
      const res = await reqVerify(reference)
      return res
    }
  
    const getPayment = async (reference: string) => {
      const res = await reqGet(reference)
      return res
    }
  
    return { initialize, verify, getPayment }
  }