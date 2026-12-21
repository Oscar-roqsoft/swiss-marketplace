// composables/requests/categories.ts
import { baseURL, asyncRequest, asyncAuthRequest } from '~/composables/utils/api'

export const getAllCategories = async () =>
  asyncRequest(`${baseURL}/categories`)

export const getCategoryBySlug = async (slug: string) =>
  asyncRequest(`${baseURL}/categories/${slug}`)

export const createCategory = async (payload: any) =>
  asyncAuthRequest(`${baseURL}/categories`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })

export const updateCategory = async (slug: string, payload: any) =>
  asyncAuthRequest(`${baseURL}/categories/${slug}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })

export const deleteCategory = async (slug: string) =>
  asyncAuthRequest(`${baseURL}/categories/${slug}`, { method: 'DELETE' })