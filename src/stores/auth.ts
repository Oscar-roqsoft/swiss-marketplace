// stores/auth.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface User {
  id: string
  _id: string
  name: string
  email: string
  role: 'customer' | 'admin'
  avatar?: string
  phone?: string
  country?: string
  city?: string
  address?: string
  dateOfBirth?: string | null
  gender?: '' | 'male' | 'female' | 'other'
  bio?: string
  isVerified: boolean
  twoFactorVerification?: boolean
  wallet?: { balance: number }
  referralCode?: string
  preferences?: {
    language?: string
    currency?: string
    theme?: string
    newsletter?: boolean
    orderUpdates?: boolean
    marketingEmails?: boolean
  }
}

const STORAGE_USER = 'emox-user'
const STORAGE_TOKEN = 'emox-token'
const STORAGE_REFRESH = 'emox-refresh-token'

export const useAuthStore = defineStore('auth', () => {
  // ─── State ──────────────────────────────────────────
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)
  const refreshToken = ref<string | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  // ─── Getters ────────────────────────────────────────
  const isAuthenticated = computed(() => !!user.value && !!token.value)
  const isAdmin = computed(() => user.value?.role === 'admin')

  // ─── Setters ────────────────────────────────────────
  const setUser = (u: User | null) => {
    user.value = u
    if (import.meta.client) {
      if (u) localStorage.setItem(STORAGE_USER, JSON.stringify(u))
      else localStorage.removeItem(STORAGE_USER)
    }
  }

  const setTokens = (t: string | null, r?: string | null) => {
    token.value = t
    if (import.meta.client) {
      if (t) localStorage.setItem(STORAGE_TOKEN, t)
      else localStorage.removeItem(STORAGE_TOKEN)
    }

    if (r !== undefined) {
      refreshToken.value = r
      if (import.meta.client) {
        if (r) localStorage.setItem(STORAGE_REFRESH, r)
        else localStorage.removeItem(STORAGE_REFRESH)
      }
    }
  }

  const setLoading = (v: boolean) => { loading.value = v }
  const setError = (v: string | null) => { error.value = v }

  const clearSession = () => {
    setUser(null)
    setTokens(null, null)
    setError(null)
  }

  // ─── Load from storage ──────────────────────────────
  const load = () => {
    if (typeof window === 'undefined') return
  
    // Restore token independently
    try {
      const storedToken = localStorage.getItem(STORAGE_TOKEN)
      token.value = storedToken || null
    } catch (error) {
      console.error('Could not restore auth token:', error)
    }
  
    // Restore user independently
    try {
      const storedUser = localStorage.getItem(STORAGE_USER)
  
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser)
  
        if (parsedUser && typeof parsedUser === 'object') {
          user.value = parsedUser
        }
      }
    } catch (error) {
      console.error('Could not restore auth user:', error)
      user.value = null
    }
  
    // Restore refresh token independently
    try {
      refreshToken.value =
        localStorage.getItem(STORAGE_REFRESH) || null
    } catch (error) {
      console.error('Could not restore refresh token:', error)
    }
  }

  load()

  return {
    // state
    user,
    token,
    refreshToken,
    loading,
    error,
    // getters
    isAuthenticated,
    isAdmin,
    // setters
    setUser,
    setTokens,
    setLoading,
    setError,
    clearSession,
    // lifecycle
    load,
  }
})