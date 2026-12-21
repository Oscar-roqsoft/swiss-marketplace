// composables/actions/user.ts
import {
    getMyProfile as reqGetProfile,
    updateProfile as reqUpdateProfile,
    updateAvatar as reqUpdateAvatar,
    updateEmail as reqUpdateEmail,
    updatePreferences as reqUpdatePreferences,
    deleteAccount as reqDeleteAccount,
  } from '~/composables/requests/user'
  import { useAuthStore } from '@/stores/auth'
  
  export const useUserActions = () => {
    const auth = useAuthStore()
    const notify = useNotify()
  
    const fetchProfile = async () => {
      const res = await reqGetProfile()
      if (res.success && res.data?.user) auth.setUser(res.data.user)
      return res
    }
  
    const updateProfile = async (payload: any) => {
      const res = await reqUpdateProfile(payload)
      if (res.success) {
        if (res.data?.user) auth.setUser(res.data.user)
        notify.success('Profile updated')
      } else {
        notify.error(res.message || 'Update failed')
      }
      return res
    }
  
    const updateAvatar = async (avatar: string) => {
      const res = await reqUpdateAvatar(avatar)
      if (res.success) {
        if (res.data?.user) auth.setUser(res.data.user)
        notify.success('Avatar updated')
      }
      return res
    }
  
    const updateEmail = async (payload: { email: string; password: string }) => {
      const res = await reqUpdateEmail(payload)
      if (res.success) notify.success('Email updated — please verify')
      else notify.error(res.message || 'Email update failed')
      return res
    }
  
    const updatePreferences = async (payload: any) => {
      const res = await reqUpdatePreferences(payload)
      if (res.success) {
        if (res.data?.user) auth.setUser(res.data.user)
        notify.success('Preferences saved')
      }
      return res
    }
  
    const deleteAccount = async (password: string) => {
      const res = await reqDeleteAccount(password)
      if (res.success) {
        auth.clearSession()
        notify.success('Account deleted')
        await navigateTo('/')
      } else {
        notify.error(res.message || 'Delete failed')
      }
      return res
    }
  
    return {
      fetchProfile,
      updateProfile,
      updateAvatar,
      updateEmail,
      updatePreferences,
      deleteAccount,
    }
  }