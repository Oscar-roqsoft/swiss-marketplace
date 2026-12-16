// stores/auth.ts
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export interface User {
  id: number
  name: string
  email: string
  avatar?: string
  role: 'customer' | 'admin'
}

const STORAGE_KEY = 'emox-user'

export const useAuthStore = defineStore('auth', () => {

  // ===== State =====
  const user = ref<User | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  // ===== Getters =====
  const isAuthenticated = computed(() => !!user.value)

  // ===== Actions =====
  async function login(email: string, password: string, remember = false) {
    loading.value = true
    error.value = null

    try {
      // TODO: replace with real API call
      await new Promise(r => setTimeout(r, 800))

      // Demo validation
      if (!email.includes('@')) throw new Error('Invalid email')
      if (password.length < 6) throw new Error('Password must be at least 6 characters')

      // Demo user — in production this comes from the API
      const demoUser: User = {
        id: 1,
        name: email.split('@')[0],
        email,
        role: email.startsWith('admin') ? 'admin' : 'customer'
      }

      user.value = demoUser

      // Persist if "remember me"
      if (remember && typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(demoUser))
      }

      return demoUser
    } catch (e: any) {
      error.value = e.message || 'Login failed'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function register(data: { name: string; email: string; password: string }) {
    loading.value = true
    error.value = null

    try {
      await new Promise(r => setTimeout(r, 800))

      if (data.password.length < 6) throw new Error('Password must be at least 6 characters')

      const newUser: User = {
        id: Date.now(),
        name: data.name,
        email: data.email,
        role: 'customer'
      }

      user.value = newUser

      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
      }

      return newUser
    } catch (e: any) {
      error.value = e.message || 'Registration failed'
      throw e
    } finally {
      loading.value = false
    }
  }

  function logout() {
    user.value = null
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  // ===== Persistence =====
  function load() {
    if (typeof window === 'undefined') return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) user.value = JSON.parse(raw)
    } catch (e) {
      console.warn('Failed to load user', e)
    }
  }

  // Load on init
  load()

  // ===== Public API =====
  return {
    // state
    user,
    loading,
    error,
    // getters
    isAuthenticated,
    // actions
    login,
    register,
    logout
  }
})