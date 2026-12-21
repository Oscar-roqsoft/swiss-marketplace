<script setup>
import { ref, reactive } from 'vue'
import { Mail, ArrowRight, ArrowLeft, Check, AlertCircle } from 'lucide-vue-next'
import { useAuthActions } from '~/composables/actions/auth'
 import { useRouter } from 'vue-router'
    import { useAuthStore } from '@/stores/auth'

definePageMeta({
  layout: 'blank',
  middleware: 'guest',
})

const auth = useAuthStore()
const actions = useAuthActions()

const email = ref('')
const touched = ref(false)
const error = ref('')
const sent = ref(false)

const validate = () => {
  error.value = ''
  touched.value = true

  if (!email.value.trim()) error.value = 'Email is required'
  else if (!/^\S+@\S+\.\S+$/.test(email.value)) error.value = 'Enter a valid email'

  return !error.value
}

const submit = async () => {
  if (!validate()) return

  const res = await actions.forgotPassword(email.value)
  if (res.success) sent.value = true
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-[#F7F8FA] px-4 dark:bg-[#080B14]">
    <div class="w-full max-w-md">

      <NuxtLink
        to="/login"
        class="mb-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#64748B] transition hover:text-[#0F172A] dark:text-[#94A3B8]"
      >
        <ArrowLeft class="h-4 w-4" />
        Back to login
      </NuxtLink>

      <div class="rounded-2xl border border-[#E5E7EB] bg-white p-8 dark:border-[#2E3548] dark:bg-[#121621]">

        <!-- Success state -->
        <template v-if="sent">
          <div class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#10B981]/10 dark:bg-[#34D399]/10">
            <div class="flex h-10 w-10 items-center justify-center rounded-full bg-[#10B981] dark:bg-[#34D399]">
              <Check class="h-5 w-5 text-white dark:text-[#080B14]" stroke-width="3" />
            </div>
          </div>

          <h1 class="text-center text-[22px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
            Check your email
          </h1>
          <p class="mt-2 text-center text-[14px] text-[#64748B] dark:text-[#94A3B8]">
            We've sent a password reset link to
            <span class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">{{ email }}</span>
          </p>
          <p class="mt-4 text-center text-[13px] text-[#94A3B8] dark:text-[#64748B]">
            Didn't get it? Check spam or
            <button
              type="button"
              @click="sent = false"
              class="font-semibold text-[#2563EB] hover:underline dark:text-[#60A5FA]"
            >
              try again
            </button>
          </p>
        </template>

        <!-- Form state -->
        <template v-else>
          <div class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
            <Mail class="h-6 w-6" />
          </div>

          <h1 class="text-center text-[22px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
            Forgot your password?
          </h1>
          <p class="mt-2 text-center text-[14px] text-[#64748B] dark:text-[#94A3B8]">
            Enter your email and we'll send you a reset link
          </p>

          <div
            v-if="error || auth.error"
            class="mt-5 flex items-start gap-2 rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/5 px-3 py-2.5 text-[13px] text-[#EF4444] dark:border-[#F87171]/30 dark:bg-[#F87171]/10 dark:text-[#F87171]"
          >
            <AlertCircle class="mt-0.5 h-4 w-4 shrink-0" />
            <span>{{ error || auth.error }}</span>
          </div>

          <form @submit.prevent="submit" class="mt-6 space-y-4">
            <div>
              <label for="email" class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                Email address
              </label>
              <div class="relative">
                <Mail class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
                <input
                  id="email"
                  v-model="email"
                  type="email"
                  autocomplete="email"
                  placeholder="you@example.com"
                  @blur="touched = true"
                  :class="[
                    'h-11 w-full rounded-lg border bg-white pl-10 pr-3.5 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#121621] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                    touched && error
                      ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                      : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15',
                  ]"
                />
              </div>
              <p v-if="touched && error" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                {{ error }}
              </p>
            </div>

            <button
              type="submit"
              :disabled="auth.loading"
              class="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
            >
              {{ auth.loading ? 'Sending…' : 'Send reset link' }}
              <ArrowRight v-if="!auth.loading" class="h-4 w-4" />
            </button>
          </form>

          <p class="mt-6 text-center text-[13px] text-[#64748B] dark:text-[#94A3B8]">
            Remember your password?
            <NuxtLink to="/login" class="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              Sign in
            </NuxtLink>
          </p>
        </template>
      </div>
    </div>
  </div>
</template>