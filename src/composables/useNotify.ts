// composables/useNotify.ts
export interface Toast {
    id: number
    type: 'success' | 'error' | 'info' | 'warning'
    message: string
  }
  
  const toasts = ref<Toast[]>([])
  let nextId = 1
  
  export const useNotify = () => {
    const add = (type: Toast['type'], message: string, duration = 4000) => {
      const id = nextId++
      toasts.value.push({ id, type, message })
      setTimeout(() => {
        toasts.value = toasts.value.filter((t) => t.id !== id)
      }, duration)
    }
  
    return {
      toasts,
      success: (message: string) => add('success', message),
      error:   (message: string) => add('error', message),
      info:    (message: string) => add('info', message),
      warning: (message: string) => add('warning', message),
      remove:  (id: number) => {
        toasts.value = toasts.value.filter((t) => t.id !== id)
      },
    }
  }