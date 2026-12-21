// plugins/auth.client.ts
import { useAuthActions } from '~/composables/actions/auth'

export default defineNuxtPlugin(() => {
    const auth = useAuthStore()
    const actions = useAuthActions()
  
    // If there's a token but no user object, fetch the current user
    if (auth.token && !auth.user) {
      actions.fetchCurrentUser().catch(() => {
        // Token expired — clearSession already called inside
      })
    }
})