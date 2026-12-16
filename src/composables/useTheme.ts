export const useTheme = () => {
    const isDark = useState<boolean>('theme-dark', () => false)
  
    const apply = (dark: boolean) => {
      if (typeof document === 'undefined') return
  
      // Smooth cross-fade
      document.documentElement.classList.add('theme-transition')
  
      document.documentElement.classList.toggle('dark', dark)
      localStorage.setItem('emox-theme', dark ? 'dark' : 'light')
  
      setTimeout(() => {
        document.documentElement.classList.remove('theme-transition')
      }, 300)
    }
  
    const init = () => {
      if (typeof window === 'undefined') return
  
      const stored = localStorage.getItem('emox-theme')
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      isDark.value = stored ? stored === 'dark' : prefersDark
      apply(isDark.value)
  
      // Follow OS changes live
      window
        .matchMedia('(prefers-color-scheme: dark)')
        .addEventListener('change', (e) => {
          if (!localStorage.getItem('emox-theme')) {
            isDark.value = e.matches
            apply(isDark.value)
          }
        })
    }
  
    const toggle = () => {
      isDark.value = !isDark.value
      apply(isDark.value)
    }
  
    const set = (dark: boolean) => {
      isDark.value = dark
      apply(dark)
    }
  
    return { isDark, toggle, set, init }
  }