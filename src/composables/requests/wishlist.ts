// composables/requests/wishlist.ts
import { baseURL, asyncAuthRequest } from '~/composables/utils/api'

export const getMyWishlist = async () =>
  asyncAuthRequest(`${baseURL}/wishlist`)

export const toggleWishlist = async (productId: string) =>
  asyncAuthRequest(`${baseURL}/wishlist/toggle`, {
    method: 'POST',
    body: JSON.stringify({ productId }),
  })

export const addToWishlist = async (productId: string) =>
  asyncAuthRequest(`${baseURL}/wishlist/add`, {
    method: 'POST',
    body: JSON.stringify({ productId }),
  })

export const removeFromWishlist = async (productId: string) =>
  asyncAuthRequest(`${baseURL}/wishlist/remove`, {
    method: 'POST',
    body: JSON.stringify({ productId }),
  })

export const clearWishlist = async () =>
  asyncAuthRequest(`${baseURL}/wishlist/clear`, { method: 'DELETE' })