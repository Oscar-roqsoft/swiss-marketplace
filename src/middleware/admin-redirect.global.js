
// middleware/admin-redirect.global.js

export default defineNuxtRouteMiddleware((to) => {
    if (import.meta.server) return
  
    // Only check customer account routes
    if (!to.path.startsWith('/account')) return
  
    const auth = useAuthStore()
  
    // Restore user and token from localStorage
    auth.load()
  
    // Admins must use the admin dashboard
    if (auth.user?.role === 'admin' && auth.token) {
      return navigateTo('/admin', {
        replace: true,
      })
    }
  })
  