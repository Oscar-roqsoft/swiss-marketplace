// middleware/auth.ts

export default defineNuxtRouteMiddleware((to) => {
    // if (import.meta.server) return
  
    // Payment callback must be accessible without login
    if (to.path === '/payment/callback') return
  
    const auth = useAuthStore()
  
    // Restore authentication from localStorage
    // auth.load()
  
    if (!auth.isAuthenticated) {
      return navigateTo({
        path: '/login',
        query: {
          redirect: to.fullPath,
        },
      })
    }
  })