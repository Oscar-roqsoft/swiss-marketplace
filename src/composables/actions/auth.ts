// composables/actions/auth.ts
import {
    signUp as reqSignUp,
    signIn as reqSignIn,
    verifyOTP as reqVerifyOTP,
    resendOTP as reqResendOTP,
    refreshToken as reqRefreshToken,
    forgotPassword as reqForgotPassword,
    resetPassword as reqResetPassword,
    updatePassword as reqUpdatePassword,
    getCurrentUser as reqGetCurrentUser,
    logout as reqLogout,
  } from '~/composables/requests/auth'
  
  export const useAuthActions = () => {
    const auth = useAuthStore()
    const notify = useNotify()
  
    // ─── Register ────────────────────────────────────────
    const register = async (payload: {
      name: string
      email: string
      password: string
      referralCode?: string
    }) => {
      auth.setLoading(true)
      auth.setError(null)
  
      const res = await reqSignUp(payload)
  
      if (res.success) {
        const d = res.data || {}
        if (d.token) auth.setTokens(d.token, d.refreshToken || '')
        if (d.user) auth.setUser(d.user)
      } else {
        auth.setError(res.message)
        notify.error(res.message || 'Registration failed')
      }
  
      auth.setLoading(false)
      return res
    }
  
    // ─── Verify OTP ──────────────────────────────────────
    const verifyOTP = async (payload: { email: string; otp: string }) => {
      auth.setLoading(true)
      auth.setError(null)
  
      const res = await reqVerifyOTP(payload)
  
      if (res.success) {
        const d = res.data || {}
        if (d.token) auth.setTokens(d.token, d.refreshToken || '')
        if (d.user) auth.setUser(d.user)
        notify.success(res.message || 'Email verified successfully')
      } else {
        auth.setError(res.message)
        notify.error(res.message || 'Verification failed')
      }
  
      auth.setLoading(false)
      return res
    }
  
    // ─── Resend OTP ──────────────────────────────────────
    const resendOTP = async (email: string) => {
      const res = await reqResendOTP({ email })
      if (res.success) {
        notify.success(res.message || 'OTP resent')
      } else {
        notify.error(res.message || 'Failed to resend OTP')
      }
      return res
    }
  
    // ─── Login ───────────────────────────────────────────
    const login = async (payload: { email: string; password: string }) => {
      auth.setLoading(true)
      auth.setError(null)
  
      const res = await reqSignIn(payload)
  
      if (res.success) {
        const d = res.data || {}
  
        if (d.requiresVerification) {
          // Not verified — token saved, but user is not "logged in"
          if (d.token) auth.setTokens(d.token, '')
          notify.info('Please verify your email to continue')
        } else {
          auth.setTokens(d.token, d.refreshToken || '')
          auth.setUser(d.user)
          notify.success('Welcome back!')
        }
      } else {
        auth.setError(res.message)
        notify.error(res.message || 'Login failed')
      }
  
      auth.setLoading(false)
      return res
    }
  
    // ─── Refresh token ───────────────────────────────────
    const refresh = async () => {
      if (!auth.refreshToken) return { success: false, message: 'No refresh token' }
  
      const res = await reqRefreshToken({ refreshToken: auth.refreshToken })
      if (res.success && res.data?.token) {
        auth.setTokens(res.data.token, res.data.refreshToken || '')
      } else {
        auth.clearSession()
      }
      return res
    }
  
    // ─── Fetch current user (hydrate from API) ───────────
    const fetchCurrentUser = async () => {
      if (!auth.token) return null
  
      const res = await reqGetCurrentUser()
  
      if (res.success && res.data?.user) {
        auth.setUser(res.data.user)
        return res.data.user
      }
  
      // Token expired / invalid → clear
      if (res.message?.toLowerCase().includes('token')) {
        auth.clearSession()
      }
      return null
    }
  
    // ─── Forgot password ─────────────────────────────────
    const forgotPassword = async (email: string) => {
      auth.setLoading(true)
      const res = await reqForgotPassword({ email })
      auth.setLoading(false)
  
      if (res.success) notify.success(res.message || 'Reset link sent to your email')
      else notify.error(res.message || 'Failed to send reset link')
      return res
    }
  
    // ─── Reset password ──────────────────────────────────
    const resetPassword = async (payload: { token: string; newPassword: string }) => {
      auth.setLoading(true)
      const res = await reqResetPassword(payload)
      auth.setLoading(false)
  
      if (res.success) notify.success(res.message || 'Password reset successfully')
      else notify.error(res.message || 'Reset failed')
      return res
    }
  
    // ─── Update password (authenticated) ─────────────────
    const updatePassword = async (payload: {
      currentPassword: string
      newPassword: string
    }) => {
      auth.setLoading(true)
      const res = await reqUpdatePassword(payload)
      auth.setLoading(false)
  
      if (res.success) notify.success(res.message || 'Password updated')
      else notify.error(res.message || 'Failed to update password')
      return res
    }
  
    // ─── Logout ──────────────────────────────────────────
    const logout = async () => {
      await reqLogout()
      auth.clearSession()
      notify.success('Signed out')
      await navigateTo('/')
    }
  
    return {
      register,
      verifyOTP,
      resendOTP,
      login,
      refresh,
      fetchCurrentUser,
      forgotPassword,
      resetPassword,
      updatePassword,
      logout,
    }
}