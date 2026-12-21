// composables/requests/reviews.ts
import { baseURL, asyncRequest, asyncAuthRequest } from '~/composables/utils/api'

export const getProductReviews = async (
  productId: string,
  query: { sort?: string; page?: number; limit?: number } = {}
) => {
  const params = new URLSearchParams()
  Object.entries(query).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') params.append(k, String(v))
  })
  const qs = params.toString()
  return asyncRequest(`${baseURL}/reviews/product/${productId}${qs ? `?${qs}` : ''}`)
}

export const createReview = async (
  productId: string,
  payload: { rating: number; title: string; body: string }
) =>
  asyncAuthRequest(`${baseURL}/reviews/product/${productId}`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })

export const updateReview = async (
  id: string,
  payload: { rating?: number; title?: string; body?: string }
) =>
  asyncAuthRequest(`${baseURL}/reviews/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })

export const deleteReview = async (id: string) =>
  asyncAuthRequest(`${baseURL}/reviews/${id}`, { method: 'DELETE' })

export const markHelpful = async (id: string) =>
  asyncAuthRequest(`${baseURL}/reviews/${id}/helpful`, { method: 'POST' })

export const getMyReviews = async () =>
  asyncAuthRequest(`${baseURL}/reviews/my`)

export const hideReview = async (id: string, isHidden = true) =>
  asyncAuthRequest(`${baseURL}/reviews/${id}/hide`, {
    method: 'PATCH',
    body: JSON.stringify({ isHidden }),
  })