<script setup>
import { ref, reactive } from 'vue'
import {
  Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft,
  ShieldCheck, Package, Truck, Heart, Check
} from 'lucide-vue-next'

definePageMeta({ layout: 'blank', middleware: 'auth' })


const auth = useAuthStore()

const form = reactive({
  email: '',
  password: '',
  remember: false
})

const showPassword = ref(false)
const touched = reactive({ email: false, password: false })

const errors = reactive({
  email: '',
  password: ''
})

const validate = () => {
  errors.email = ''
  errors.password = ''
  touched.email = true
  touched.password = true

  if (!form.email.trim()) errors.email = 'Email is required'
  else if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Enter a valid email'

  if (!form.password) errors.password = 'Password is required'
  else if (form.password.length < 6) errors.password = 'Password must be at least 6 characters'

  return !errors.email && !errors.password
}

const submit = async () => {
  if (!validate()) return
  try {
    await auth.login(form.email, form.password, form.remember)
    await navigateTo('/')
  } catch (e) {
    // error stored in auth.error
  }
}
</script>

<template>
  <div class="flex min-h-screen">

    <!-- ===== LEFT: Form ===== -->
    <div class="flex w-full flex-col justify-center px-5 py-10 sm:px-8 lg:w-1/2 lg:px-16 xl:px-20">

      <div class="mx-auto w-full max-w-[420px]">

        <!-- Back link -->
        <NuxtLink
          to="/"
          class="mb-8 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#64748B] transition hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#EDF1F7]"
        >
          <ArrowLeft class="h-4 w-4" />
          Back to shop
        </NuxtLink>

        <!-- Brand -->
        <NuxtLink to="/" aria-label="e.mox home">
          <span class="text-[28px] font-extrabold leading-none tracking-tight text-[#2563EB] dark:text-[#3B82F6]">
            e<span class="text-[#0F172A] dark:text-[#EDF1F7]">.</span>mox
          </span>
        </NuxtLink>

        <!-- Heading -->
        <h1 class="mt-8 text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#0F172A] sm:text-[30px] dark:text-[#EDF1F7]">
          Welcome back
        </h1>
        <p class="mt-2 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
          Sign in to your account to continue shopping
        </p>

        <!-- Error banner -->
        <div
          v-if="auth.error"
          class="mt-5 rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/5 px-4 py-3 text-[13px] text-[#EF4444] dark:border-[#F87171]/30 dark:bg-[#F87171]/10 dark:text-[#F87171]"
        >
          {{ auth.error }}
        </div>

        <!-- Form -->
        <form @submit.prevent="submit" class="mt-8 space-y-5">

          <!-- Email -->
          <div>
            <label for="email" class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              Email address
            </label>
            <div class="relative">
              <Mail class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
              <input
                id="email"
                v-model="form.email"
                type="email"
                autocomplete="email"
                placeholder="you@example.com"
                @blur="touched.email = true"
                :class="[
                  'h-11 w-full rounded-lg border bg-white pl-10 pr-3.5 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#121621] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                  touched.email && errors.email
                    ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                    : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                ]"
              />
            </div>
            <p v-if="touched.email && errors.email" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
              {{ errors.email }}
            </p>
          </div>

          <!-- Password -->
          <div>
            <div class="mb-1.5 flex items-center justify-between">
              <label for="password" class="block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                Password
              </label>
              <NuxtLink
                to="/forgot-password"
                class="text-[12px] font-medium text-[#2563EB] transition hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#3B82F6]"
              >
                Forgot?
              </NuxtLink>
            </div>
            <div class="relative">
              <Lock class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
              <input
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                placeholder="Enter your password"
                @blur="touched.password = true"
                :class="[
                  'h-11 w-full rounded-lg border bg-white pl-10 pr-11 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#121621] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                  touched.password && errors.password
                    ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                    : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                ]"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
                class="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#94A3B8] transition hover:bg-[#F3F4F6] hover:text-[#0F172A] dark:text-[#64748B] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
              >
                <Eye v-if="!showPassword" class="h-4 w-4" />
                <EyeOff v-else class="h-4 w-4" />
              </button>
            </div>
            <p v-if="touched.password && errors.password" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
              {{ errors.password }}
            </p>
          </div>

          <!-- Remember me -->
          <div class="flex items-center justify-between">
            <label class="flex cursor-pointer items-center gap-2 text-[13px] text-[#475569] dark:text-[#94A3B8]">
              <input
                type="checkbox"
                v-model="form.remember"
                class="h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#475569] dark:bg-[#1B202E]"
              />
              Remember me
            </label>
          </div>

          <!-- Submit -->
          <button
            type="submit"
            :disabled="auth.loading"
            class="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
          >
            {{ auth.loading ? 'Signing in…' : 'Sign in' }}
            <ArrowRight v-if="!auth.loading" class="h-4 w-4" />
          </button>
        </form>

        <!-- Divider -->
        <div class="my-6 flex items-center gap-3">
          <div class="h-px flex-1 bg-[#E5E7EB] dark:bg-[#2E3548]" />
          <span class="text-[12px] font-medium text-[#94A3B8] dark:text-[#64748B]">OR CONTINUE WITH</span>
          <div class="h-px flex-1 bg-[#E5E7EB] dark:bg-[#2E3548]" />
        </div>

        <!-- Social login -->
        <div class="grid grid-cols-2 gap-2">
          <button
            type="button"
            class="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white text-[13px] font-medium text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google
          </button>
          <button
            type="button"
            class="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white text-[13px] font-medium text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="#1877F2">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            Facebook
          </button>
        </div>

        <!-- Sign up link -->
        <p class="mt-8 text-center text-[13px] text-[#64748B] dark:text-[#94A3B8]">
          Don't have an account?
          <NuxtLink to="/register" class="font-semibold text-[#2563EB] transition hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#3B82F6]">
            Sign up
          </NuxtLink>
        </p>
      </div>
    </div>

    <!-- ===== RIGHT: Visual (desktop only) ===== -->
    <div class="relative hidden overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB] lg:block lg:w-1/2 dark:from-[#0A1120] dark:via-[#0F2A5C] dark:to-[#1D4ED8]">

      <!-- Decorative glows -->
      <div class="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#60A5FA]/30 blur-3xl" />
      <div class="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-[#3B82F6]/25 blur-3xl" />

      <!-- Content -->
      <div class="relative flex h-full flex-col items-center justify-center px-12 xl:px-20">

        <div class="max-w-md">

          <h2 class="text-[32px] font-bold leading-tight tracking-[-0.02em] text-white xl:text-[38px]">
            Everything you need.
            <br />
            <span class="bg-gradient-to-r from-[#93C5FD] to-[#DBEAFE] bg-clip-text text-transparent">
              One trusted marketplace.
            </span>
          </h2>

          <p class="mt-4 text-[15px] leading-relaxed text-blue-100/90">
            Join thousands of shoppers who trust e.mox for fast delivery, secure payments, and everyday essentials.
          </p>

          <!-- Feature list -->
          <ul class="mt-8 space-y-3.5">
            <li
              v-for="feature in [
                { icon: Truck,       text: 'Fast delivery across the country' },
                { icon: ShieldCheck, text: 'Secure checkout & buyer protection' },
                { icon: Package,     text: '7-day easy returns on all orders' },
                { icon: Heart,       text: 'Save favorites with one tap' }
              ]"
              :key="feature.text"
              class="flex items-center gap-3 text-[14px] text-blue-50/90"
            >
              <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm">
                <component :is="feature.icon" class="h-4 w-4 text-white" />
              </div>
              {{ feature.text }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>