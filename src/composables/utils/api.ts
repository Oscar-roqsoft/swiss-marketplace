// utils/api.ts
export const baseURL = (() => {
    // if (typeof useRuntimeConfig !== 'undefined') {
    //   try {
    //     return useRuntimeConfig().public.apiBase
    //   } catch { /* not in Nuxt context */ }
    // }
    // return 'http://localhost:5000/api/v1'
    return 'https://swiss-marketplace-db.onrender.com/api/v1' 

  })()
  
  export interface ApiResponse<T = any> {
    success: boolean
    message: string
    data?: T
    errors?: any
  }
  
  /**
   * Wraps fetch — handles JSON, auth header, and returns parsed body.
   * Never throws on HTTP errors (returns the parsed body so callers can
   * inspect `success`).
   */
  export const asyncRequest = async <T = any>(
    url: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> => {
    try {
      const res = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {}),
        },
      })
  
      const body = await res.json().catch(() => ({
        success: false,
        message: `Request failed (${res.status})`,
      }))
  
      // If backend didn't include `success`, infer from status
      if (typeof body.success === 'undefined') {
        body.success = res.ok
      }
  
      return body as ApiResponse<T>
    } catch (error: any) {
      console.error('asyncRequest error:', error)
      return {
        success: false,
        message: error?.message || 'Network error. Please try again.',
      }
    }
  }
  
  /**
   * Same as asyncRequest, but adds Bearer token from the auth store.
   * Use for any authenticated endpoint.
   */
  export const asyncAuthRequest = async <T = any>(
    url: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> => {
    const auth = useAuthStore()
    const token = auth.token
  
    return asyncRequest<T>(url, {
      ...options,
      headers: {
        ...(options.headers || {}),
        Authorization: `Bearer ${token}`,
      },
    })
  }