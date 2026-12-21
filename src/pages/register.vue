<script setup>
import { ref, reactive, computed } from 'vue'
import {
  User, Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft,
  ShieldCheck, Package, Truck, Sparkles, Heart, AlertCircle,
} from 'lucide-vue-next'
import { useAuthActions } from '~/composables/actions/auth'
 import { useRouter } from 'vue-router'
    import { useAuthStore } from '@/stores/auth'

definePageMeta({
  layout: 'blank',
  middleware: 'guest',
})

const auth = useAuthStore()
const actions = useAuthActions()

const form = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false,
  referralCode: '',
})

const showPassword = ref(false)
const showConfirm = ref(false)
const touched = reactive({
  name: false,
  email: false,
  password: false,
  confirmPassword: false,
})

const errors = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptTerms: '',
})

const passwordStrength = computed(() => {
  const p = form.password
  if (!p) return { score: 0, label: '', color: '' }
  let score = 0
  if (p.length >= 8) score++
  if (/[A-Z]/.test(p)) score++
  if (/[0-9]/.test(p)) score++
  if (/[^A-Za-z0-9]/.test(p)) score++
  const map = {
    0: { label: 'Too short', color: '#EF4444' },
    1: { label: 'Weak', color: '#EF4444' },
    2: { label: 'Fair', color: '#F59E0B' },
    3: { label: 'Good', color: '#10B981' },
    4: { label: 'Strong', color: '#10B981' },
  }
  return { score, ...map[score] }
})

const validate = () => {
  Object.keys(errors).forEach((k) => (errors[k] = ''))
  touched.name = touched.email = touched.password = touched.confirmPassword = true

  if (!form.name.trim()) errors.name = 'Name is required'
  else if (form.name.trim().length < 2) errors.name = 'Name is too short'

  if (!form.email.trim()) errors.email = 'Email is required'
  else if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Enter a valid email'

  if (!form.password) errors.password = 'Password is required'
  else if (form.password.length < 8) errors.password = 'Password must be at least 8 characters'

  if (!form.confirmPassword) errors.confirmPassword = 'Please confirm your password'
  else if (form.password !== form.confirmPassword) errors.confirmPassword = 'Passwords do not match'

  if (!form.acceptTerms) errors.acceptTerms = 'You must accept the terms'

  return Object.values(errors).every((e) => !e)
}

const submit = async () => {
  if (!validate()) return

  const res = await actions.register({
    name: form.name,
    email: form.email,
    password: form.password,
    referralCode: form.referralCode || undefined,
  })

  if (res.success) {
    await navigateTo({ path: '/verify-otp', query: { email: form.email } })
  }
}
</script>

<template>
  <div class="flex h-screen overflow-y-auto">

    <!-- LEFT: Form -->
    <div class="flex w-full flex-col justify-center overflow-y-auto px-5 py-10 sm:px-8 lg:w-1/2 lg:px-16 xl:px-20">
      <div class="mx-auto w-full max-w-[420px]">

        <NuxtLink
          to="/"
          class="mb-8 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#64748B] transition hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#EDF1F7]"
        >
          <ArrowLeft class="h-4 w-4" />
          Back to shop
        </NuxtLink>

        <NuxtLink to="/" aria-label="e.mox home">
          <span class="text-[28px] font-extrabold leading-none tracking-tight text-[#2563EB] dark:text-[#3B82F6]">
            e<span class="text-[#0F172A] dark:text-[#EDF1F7]">.</span>mox
          </span>
        </NuxtLink>

        <h1 class="mt-8 text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#0F172A] sm:text-[30px] dark:text-[#EDF1F7]">
          Create your account
        </h1>
        <p class="mt-2 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
          Join thousands of shoppers. It's fast and free.
        </p>

        <!-- Error banner -->
        <div
          v-if="auth.error"
          class="mt-5 flex items-start gap-2 rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/5 px-4 py-3 text-[13px] text-[#EF4444] dark:border-[#F87171]/30 dark:bg-[#F87171]/10 dark:text-[#F87171]"
        >
          <AlertCircle class="mt-0.5 h-4 w-4 shrink-0" />
          <span>{{ auth.error }}</span>
        </div>

        <form @submit.prevent="submit" class="mt-8 space-y-5">

          <!-- Name -->
          <div>
            <label for="name" class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              Full name
            </label>
            <div class="relative">
              <User class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
              <input
                id="name"
                v-model="form.name"
                type="text"
                autocomplete="name"
                placeholder="John Doe"
                @blur="touched.name = true"
                :class="[
                  'h-11 w-full rounded-lg border bg-white pl-10 pr-3.5 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#121621] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                  touched.name && errors.name
                    ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                    : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15',
                ]"
              />
            </div>
            <p v-if="touched.name && errors.name" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
              {{ errors.name }}
            </p>
          </div>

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
                    : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15',
                ]"
              />
            </div>
            <p v-if="touched.email && errors.email" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
              {{ errors.email }}
            </p>
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              Password
            </label>
            <div class="relative">
              <Lock class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
              <input
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="new-password"
                placeholder="At least 8 characters"
                @blur="touched.password = true"
                :class="[
                  'h-11 w-full rounded-lg border bg-white pl-10 pr-11 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#121621] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                  touched.password && errors.password
                    ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                    : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15',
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

            <!-- Strength meter -->
            <div v-if="form.password" class="mt-2">
              <div class="flex gap-1">
                <div
                  v-for="i in 4"
                  :key="i"
                  class="h-1 flex-1 rounded-full transition"
                  :class="i <= passwordStrength.score ? 'bg-current' : 'bg-[#E5E7EB] dark:bg-[#2E3548]'"
                  :style="i <= passwordStrength.score ? { color: passwordStrength.color } : {}"
                />
              </div>
              <p class="mt-1 text-[11px] font-medium" :style="{ color: passwordStrength.color }">
                {{ passwordStrength.label }}
              </p>
            </div>

            <p v-if="touched.password && errors.password" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
              {{ errors.password }}
            </p>
          </div>

          <!-- Confirm password -->
          <div>
            <label for="confirmPassword" class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              Confirm password
            </label>
            <div class="relative">
              <Lock class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
              <input
                id="confirmPassword"
                v-model="form.confirmPassword"
                :type="showConfirm ? 'text' : 'password'"
                autocomplete="new-password"
                placeholder="Re-enter your password"
                @blur="touched.confirmPassword = true"
                :class="[
                  'h-11 w-full rounded-lg border bg-white pl-10 pr-11 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#121621] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                  touched.confirmPassword && errors.confirmPassword
                    ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                    : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15',
                ]"
              />
              <button
                type="button"
                @click="showConfirm = !showConfirm"
                :aria-label="showConfirm ? 'Hide password' : 'Show password'"
                class="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#94A3B8] transition hover:bg-[#F3F4F6] hover:text-[#0F172A] dark:text-[#64748B] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
              >
                <Eye v-if="!showConfirm" class="h-4 w-4" />
                <EyeOff v-else class="h-4 w-4" />
              </button>
            </div>
            <p v-if="touched.confirmPassword && errors.confirmPassword" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
              {{ errors.confirmPassword }}
            </p>
          </div>

          <!-- Referral code (optional) -->
          <div>
            <label for="referralCode" class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              Referral code <span class="font-normal text-[#94A3B8] dark:text-[#64748B]">(optional)</span>
            </label>
            <input
              id="referralCode"
              v-model="form.referralCode"
              type="text"
              placeholder="Enter if you have one"
              class="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-[14px] uppercase text-[#0F172A] outline-none transition placeholder:normal-case placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15"
            />
          </div>

          <!-- Terms -->
          <div>
            <label class="flex cursor-pointer items-start gap-2.5 text-[13px] text-[#475569] dark:text-[#94A3B8]">
              <input
                type="checkbox"
                v-model="form.acceptTerms"
                class="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#475569] dark:bg-[#1B202E]"
              />
              <span>
                I agree to the
                <NuxtLink to="/terms" class="font-medium text-[#2563EB] hover:underline dark:text-[#60A5FA]">Terms of Service</NuxtLink>
                and
                <NuxtLink to="/privacy" class="font-medium text-[#2563EB] hover:underline dark:text-[#60A5FA]">Privacy Policy</NuxtLink>
              </span>
            </label>
            <p v-if="errors.acceptTerms" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
              {{ errors.acceptTerms }}
            </p>
          </div>

          <!-- Submit -->
          <button
            type="submit"
            :disabled="auth.loading"
            class="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
          >
            {{ auth.loading ? 'Creating account…' : 'Create account' }}
            <ArrowRight v-if="!auth.loading" class="h-4 w-4" />
          </button>
        </form>

        <p class="mt-8 text-center text-[13px] text-[#64748B] dark:text-[#94A3B8]">
          Already have an account?
          <NuxtLink to="/login" class="font-semibold text-[#2563EB] transition hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#3B82F6]">
            Sign in
          </NuxtLink>
        </p>
      </div>
    </div>

    <!-- RIGHT: Visual -->
    <div class="relative hidden overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB] lg:block lg:w-1/2 dark:from-[#0A1120] dark:via-[#0F2A5C] dark:to-[#1D4ED8]">
      <div class="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#60A5FA]/30 blur-3xl" />
      <div class="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-[#3B82F6]/25 blur-3xl" />

      <div class="relative flex h-full flex-col items-center justify-center px-12 xl:px-20">
        <div class="max-w-md">
          <h2 class="text-[32px] font-bold leading-tight tracking-[-0.02em] text-white xl:text-[38px]">
            Join the community.<br />
            <span class="bg-gradient-to-r from-[#93C5FD] to-[#DBEAFE] bg-clip-text text-transparent">
              Shop smarter.
            </span>
          </h2>

          <p class="mt-4 text-[15px] leading-relaxed text-blue-100/90">
            Create an account to save favorites, track orders, and get early access to exclusive deals.
          </p>

          <ul class="mt-8 space-y-3.5">
            <li
              v-for="feature in [
                { icon: Sparkles, text: 'Early access to sales and new arrivals' },
                { icon: Heart, text: 'Save products to your wishlist' },
                { icon: Package, text: 'Track orders in real time' },
                { icon: ShieldCheck, text: 'Faster checkout with saved details' },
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