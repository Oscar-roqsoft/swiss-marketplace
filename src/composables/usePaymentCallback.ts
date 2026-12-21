// composables/usePaymentCallback.ts
import { usePaymentsActions } from '~/composables/actions/payments'
import { useOrdersActions } from '~/composables/actions/orders'
import { useCartActions } from '~/composables/actions/cart'
import { useWalletActions } from '~/composables/actions/wallet'
import { useNotify } from '~/composables/useNotify'

export type CallbackStatus = 'verifying' | 'success' | 'failed' | 'pending'

export const usePaymentCallback = () => {
  const paymentsActions = usePaymentsActions()
  const ordersActions = useOrdersActions()
  const cartActions = useCartActions()
  const walletActions = useWalletActions()
  const notify = useNotify()

  /**
   * Extracts the payment reference from the URL.
   * Different providers use different query params:
   *   - Paystack:    `reference`
   *   - Flutterwave: `tx_ref`
   *   - OPay:        `reference`
   */
  const extractReference = (query: Record<string, any>): string => {
    return String(query.reference || query.tx_ref || query.ref || '')
  }

  /**
   * Verify a payment and handle post-verification side effects.
   * Returns the status + payment data.
   */
  const verify = async (
    reference: string
  ): Promise<{ status: CallbackStatus; payment?: any; message?: string }> => {
    if (!reference) {
      return { status: 'failed', message: 'No payment reference provided' }
    }

    const res = await paymentsActions.verify(reference)

    if (!res.success) {
      return { status: 'failed', message: res.message || 'Verification failed' }
    }

    const payment = res.data?.payment

    if (!payment) {
      return { status: 'failed', message: 'Payment not found' }
    }

    if (payment.status === 'success') {
      // Sync local state — the backend already marked the order paid
      // (or credited the wallet) via `fulfillPayment`
      await cartActions.fetchCart({ force: true }).catch(() => {})
      await walletActions.fetchWallet({ force: true }).catch(() => {})

      // Refresh orders so the order list reflects the new paid order
      if (payment.purpose === 'order') {
        await ordersActions.fetchMyOrders({}, { force: true }).catch(() => {})
      }

      return { status: 'success', payment }
    }

    if (payment.status === 'pending') {
      return { status: 'pending', payment }
    }

    return { status: 'failed', payment, message: 'Payment was not successful' }
  }

  return { extractReference, verify }
}