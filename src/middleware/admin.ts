
// middleware/auth.js

export default defineNuxtRouteMiddleware((to) => {
    // if (import.meta.server) return
  
    const auth = useAuthStore()
  
    // Redirect unauthenticated users to login
    if (!auth.isAuthenticated) {
      return navigateTo({
        path: '/login',
        query: {
          redirect: to.fullPath,
        },
        replace: true,
      })
    }
  })
  
  
  