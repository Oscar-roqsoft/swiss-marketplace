// composables/requests/products.ts
import { baseURL, asyncRequest, asyncAuthRequest } from '~/composables/utils/api'

export interface ProductQuery {
  category?: string
  search?: string
  minPrice?: number
  maxPrice?: number
  minRating?: number
  inStock?: boolean
  isLatest?: boolean
  isBestSeller?: boolean
  isDeal?: boolean
  sort?: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest'
  page?: number
  limit?: number
}

export const getAllProducts = async (query: ProductQuery = {}) => {
  const params = new URLSearchParams()
  Object.entries(query).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') {
      params.append(k, String(v))
    }
  })
  const qs = params.toString()
  return asyncRequest(`${baseURL}/products${qs ? `?${qs}` : ''}`)
}

export const getProductById = async (id: string) =>
  asyncRequest(`${baseURL}/products/${id}`)

export const getProductBySku = async (sku: string) =>
  asyncRequest(`${baseURL}/products/sku/${sku}`)

export const getRelatedProducts = async (id: string, limit = 4) =>
  asyncRequest(`${baseURL}/products/${id}/related?limit=${limit}`)

export const searchProducts = async (q: string, limit = 20) =>
  asyncRequest(`${baseURL}/products/search?q=${encodeURIComponent(q)}&limit=${limit}`)

// ─── Admin ─────────────────────────────────────────────
export const createProduct = async (payload: any) =>
  asyncAuthRequest(`${baseURL}/products`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })

export const updateProduct = async (id: string, payload: any) =>
  asyncAuthRequest(`${baseURL}/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })

export const deleteProduct = async (id: string) =>
  asyncAuthRequest(`${baseURL}/products/${id}`, { method: 'DELETE' })

export const updateStock = async (id: string, payload: { delta?: number; set?: number }) =>
  asyncAuthRequest(`${baseURL}/products/${id}/stock`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })