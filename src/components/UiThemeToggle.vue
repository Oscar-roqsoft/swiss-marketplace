<template>
    <button
      @click="toggle"
      :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
      :title="isDark ? 'Light mode' : 'Dark mode'"
      class="relative flex h-9 w-9 items-center justify-center rounded-lg
             text-muted transition hover:bg-subtle hover:text-ink
             focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
    >
      <Transition name="theme-icon" mode="out-in">
        <Sun  v-if="isDark" key="sun"  class="h-[18px] w-[18px]" />
        <Moon v-else      key="moon" class="h-[18px] w-[18px]" />
      </Transition>
    </button>
  </template>
  
  <script setup>
  import { Sun, Moon } from 'lucide-vue-next'
  
  const { isDark, toggle } = useTheme()
  </script>
  
  <style scoped>
  .theme-icon-enter-active,
  .theme-icon-leave-active {
    transition: transform 0.2s ease, opacity 0.2s ease;
  }
  .theme-icon-enter-from { transform: rotate(-90deg) scale(0.5); opacity: 0; }
  .theme-icon-leave-to   { transform: rotate(90deg)  scale(0.5); opacity: 0; }
  </style>