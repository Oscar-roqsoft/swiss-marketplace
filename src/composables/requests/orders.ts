// composables/requests/orders.ts
import { baseURL, asyncAuthRequest } from '~/composables/utils/api'

export const createOrder = async (payload: {
  shippingAddress: any
  email: string
  paymentMethod: string
  couponCode?: string
}) =>
  asyncAuthRequest(`${baseURL}/orders`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })

export const getMyOrders = async (query: { status?: string; page?: number; limit?: number } = {}) => {
  const params = new URLSearchParams()
  Object.entries(query).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') params.append(k, String(v))
  })
  const qs = params.toString()
  return asyncAuthRequest(`${baseURL}/orders${qs ? `?${qs}` : ''}`)
}

export const getOrderById = async (id: string) =>
  asyncAuthRequest(`${baseURL}/orders/${id}`)

export const cancelOrder = async (id: string) =>
  asyncAuthRequest(`${baseURL}/orders/${id}/cancel`, { method: 'POST' })

// ─── Admin ─────────────────────────────────────────────
export const getAllOrders = async (query: Record<string, any> = {}) => {
  const params = new URLSearchParams()
  Object.entries(query).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') params.append(k, String(v))
  })
  const qs = params.toString()
  return asyncAuthRequest(`${baseURL}/orders/admin/all${qs ? `?${qs}` : ''}`)
}

export const updateOrderStatus = async (id: string, payload: {
  status: string
  trackingNumber?: string
  note?: string
}) =>
  asyncAuthRequest(`${baseURL}/orders/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })

export const markOrderPaid = async (id: string, paymentReference?: string) =>
  asyncAuthRequest(`${baseURL}/orders/${id}/paid`, {
    method: 'PATCH',
    body: JSON.stringify({ paymentReference }),
  })