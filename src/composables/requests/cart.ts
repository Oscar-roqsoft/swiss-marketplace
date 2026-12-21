// composables/requests/cart.ts
import { baseURL, asyncAuthRequest } from '~/composables/utils/api'

export const getMyCart = async () =>
  asyncAuthRequest(`${baseURL}/cart`)

export const addToCart = async (payload: {
  productId: string
  quantity?: number
  color?: string | null
  size?: string | null
}) =>
  asyncAuthRequest(`${baseURL}/cart/items`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })

export const updateCartItem = async (payload: {
  productId: string
  quantity: number
  color?: string | null
  size?: string | null
}) =>
  asyncAuthRequest(`${baseURL}/cart/items`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })

export const removeFromCart = async (payload: {
  productId: string
  color?: string | null
  size?: string | null
}) =>
  asyncAuthRequest(`${baseURL}/cart/items`, {
    method: 'DELETE',
    body: JSON.stringify(payload),
  })

export const clearCart = async () =>
  asyncAuthRequest(`${baseURL}/cart`, { method: 'DELETE' })