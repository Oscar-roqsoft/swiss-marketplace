/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        './app/components/**/*.{vue,js,ts}',
        './app/layouts/**/*.{vue,js,ts}',
        './app/pages/**/*.{vue,js,ts}',
        './components/**/*.{vue,js,ts}',
        './layouts/**/*.{vue,js,ts}',
        './pages/**/*.{vue,js,ts}',
        './app.vue',
      "./error.vue",
      "./src/**/*.{html,vue,js}",
    ],
    theme: {
        extend: {
          colors: {
            colors: {
                page:            'rgb(var(--color-page)            / <alpha-value>)',
                surface:         'rgb(var(--color-surface)         / <alpha-value>)',
                subtle:          'rgb(var(--color-subtle)          / <alpha-value>)',
                raised:          'rgb(var(--color-raised)          / <alpha-value>)',
                border:          'rgb(var(--color-border)          / <alpha-value>)',
                ink:             'rgb(var(--color-ink)             / <alpha-value>)',
                muted:           'rgb(var(--color-muted)           / <alpha-value>)',
                faint:           'rgb(var(--color-faint)           / <alpha-value>)',
                primary:         'rgb(var(--color-primary)         / <alpha-value>)',
                success:         'rgb(var(--color-success)         / <alpha-value>)',
                warning:         'rgb(var(--color-warning)         / <alpha-value>)',
                danger:          'rgb(var(--color-danger)          / <alpha-value>)',
          },
        }
        }
      },
      plugins: [require('@tailwindcss/typography')]
  }