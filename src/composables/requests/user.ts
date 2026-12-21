// composables/requests/user.ts
import { baseURL, asyncAuthRequest } from '~/composables/utils/api'

export const getMyProfile = async () =>
  asyncAuthRequest(`${baseURL}/users/profile`)

export const updateProfile = async (payload: any) =>
  asyncAuthRequest(`${baseURL}/users/profile`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })

export const updateAvatar = async (avatar: string) =>
  asyncAuthRequest(`${baseURL}/users/avatar`, {
    method: 'PUT',
    body: JSON.stringify({ avatar }),
  })

export const updateEmail = async (payload: { email: string; password: string }) =>
  asyncAuthRequest(`${baseURL}/users/email`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })

export const updatePreferences = async (payload: any) =>
  asyncAuthRequest(`${baseURL}/users/preferences`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })

export const deleteAccount = async (password: string) =>
  asyncAuthRequest(`${baseURL}/users/account`, {
    method: 'DELETE',
    body: JSON.stringify({ password }),
  })