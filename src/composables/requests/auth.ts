// composables/requests/auth.ts
import { baseURL, asyncRequest, asyncAuthRequest } from '~/composables/utils/api'

// ─── Public endpoints ──────────────────────────────────

export const signUp = async (payload: {
  name: string
  email: string
  password: string
  referralCode?: string
}) => {
  return asyncRequest(`${baseURL}/auth/register`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export const signIn = async (payload: { email: string; password: string }) => {
  return asyncRequest(`${baseURL}/auth/login`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export const verifyOTP = async (payload: { email: string; otp: string }) => {
  return asyncRequest(`${baseURL}/auth/verify-otp`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export const resendOTP = async (payload: { email: string }) => {
  return asyncRequest(`${baseURL}/auth/resend-otp`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export const refreshToken = async (payload: { refreshToken: string }) => {
  return asyncRequest(`${baseURL}/auth/refresh-token`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export const forgotPassword = async (payload: { email: string }) => {
  return asyncRequest(`${baseURL}/auth/forgot-password`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export const resetPassword = async (payload: {
  token: string
  newPassword: string
}) => {
  return asyncRequest(`${baseURL}/auth/reset-password`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

// ─── Authenticated endpoints ───────────────────────────

export const getCurrentUser = async () => {
  return asyncAuthRequest(`${baseURL}/auth/me`, { method: 'GET' })
}

export const updatePassword = async (payload: {
  currentPassword: string
  newPassword: string
}) => {
  return asyncAuthRequest(`${baseURL}/auth/update-password`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export const logout = async () => {
  return asyncAuthRequest(`${baseURL}/auth/logout`, { method: 'POST' })
}

// ─── Admin ─────────────────────────────────────────────

export const getAllUsers = async () => {
  return asyncAuthRequest(`${baseURL}/auth/users`, { method: 'GET' })
}