// composables/requests/addresses.ts
import { baseURL, asyncAuthRequest } from '~/composables/utils/api'

export const getMyAddresses = async () =>
  asyncAuthRequest(`${baseURL}/addresses`)

export const createAddress = async (payload: any) =>
  asyncAuthRequest(`${baseURL}/addresses`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })

export const updateAddress = async (id: string, payload: any) =>
  asyncAuthRequest(`${baseURL}/addresses/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })

export const deleteAddress = async (id: string) =>
  asyncAuthRequest(`${baseURL}/addresses/${id}`, { method: 'DELETE' })

export const setDefaultAddress = async (id: string) =>
  asyncAuthRequest(`${baseURL}/addresses/${id}/default`, { method: 'POST' })