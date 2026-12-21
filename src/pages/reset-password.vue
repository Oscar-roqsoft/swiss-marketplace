<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { Lock, Eye, EyeOff, ArrowRight, AlertCircle, Check } from 'lucide-vue-next'
import { useAuthActions } from '~/composables/actions/auth'
 import { useRouter } from 'vue-router'
    import { useAuthStore } from '@/stores/auth'

definePageMeta({ layout: 'blank' })

const auth = useAuthStore()
const actions = useAuthActions()
const route = useRoute()

const token = computed(() => String(route.query.token || ''))

const form = reactive({ password: '', confirmPassword: '' })
const showPassword = ref(false)
const showConfirm = ref(false)
const touched = reactive({ password: false, confirmPassword: false })
const errors = reactive({ password: '', confirmPassword: '' })
const done = ref(false)

onMounted(() => {
  if (!token.value) {
    navigateTo('/forgot-password')
  }
})

const validate = () => {
  errors.password = ''
  errors.confirmPassword = ''
  touched.password = true
  touched.confirmPassword = true

  if (!form.password) errors.password = 'Password is required'
  else if (form.password.length < 8) errors.password = 'Password must be at least 8 characters'

  if (!form.confirmPassword) errors.confirmPassword = 'Please confirm your password'
  else if (form.password !== form.confirmPassword) errors.confirmPassword = 'Passwords do not match'

  return !errors.password && !errors.confirmPassword
}

const submit = async () => {
  if (!validate()) return

  const res = await actions.resetPassword({
    token: token.value,
    newPassword: form.password,
  })

  if (res.success) {
    done.value = true
    setTimeout(() => navigateTo('/login'), 2000)
  }
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-[#F7F8FA] px-4 dark:bg-[#080B14]">
    <div class="w-full max-w-md">
      <div class="rounded-2xl border border-[#E5E7EB] bg-white p-8 dark:border-[#2E3548] dark:bg-[#121621]">

        <!-- Success -->
        <template v-if="done">
          <div class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#10B981]/10 dark:bg-[#34D399]/10">
            <div class="flex h-10 w-10 items-center justify-center rounded-full bg-[#10B981] dark:bg-[#34D399]">
              <Check class="h-5 w-5 text-white dark:text-[#080B14]" stroke-width="3" />
            </div>
          </div>
          <h1 class="text-center text-[22px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
            Password reset successfully
          </h1>
          <p class="mt-2 text-center text-[14px] text-[#64748B] dark:text-[#94A3B8]">
            Redirecting you to sign in…
          </p>
        </template>

        <!-- Form -->
        <template v-else>
          <div class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
            <Lock class="h-6 w-6" />
          </div>

          <h1 class="text-center text-[22px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
            Reset your password
          </h1>
          <p class="mt-2 text-center text-[14px] text-[#64748B] dark:text-[#94A3B8]">
            Enter a new password for your account
          </p>

          <div
            v-if="auth.error"
            class="mt-5 flex items-start gap-2 rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/5 px-3 py-2.5 text-[13px] text-[#EF4444] dark:border-[#F87171]/30 dark:bg-[#F87171]/10 dark:text-[#F87171]"
          >
            <AlertCircle class="mt-0.5 h-4 w-4 shrink-0" />
            <span>{{ auth.error }}</span>
          </div>

          <form @submit.prevent="submit" class="mt-6 space-y-4">

            <!-- Password -->
            <div>
              <label for="password" class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                New password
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
                  class="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#94A3B8] transition hover:bg-[#F3F4F6] dark:text-[#64748B] dark:hover:bg-[#1B202E]"
                >
                  <Eye v-if="!showPassword" class="h-4 w-4" />
                  <EyeOff v-else class="h-4 w-4" />
                </button>
              </div>
              <p v-if="touched.password && errors.password" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                {{ errors.password }}
              </p>
            </div>

            <!-- Confirm -->
            <div>
              <label for="confirmPassword" class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                Confirm new password
              </label>
              <div class="relative">
                <Lock class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
                <input
                  id="confirmPassword"
                  v-model="form.confirmPassword"
                  :type="showConfirm ? 'text' : 'password'"
                  autocomplete="new-password"
                  placeholder="Re-enter password"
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
                  class="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#94A3B8] transition hover:bg-[#F3F4F6] dark:text-[#64748B] dark:hover:bg-[#1B202E]"
                >
                  <Eye v-if="!showConfirm" class="h-4 w-4" />
                  <EyeOff v-else class="h-4 w-4" />
                </button>
              </div>
              <p v-if="touched.confirmPassword && errors.confirmPassword" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                {{ errors.confirmPassword }}
              </p>
            </div>

            <button
              type="submit"
              :disabled="auth.loading"
              class="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
            >
              {{ auth.loading ? 'Resetting…' : 'Reset password' }}
              <ArrowRight v-if="!auth.loading" class="h-4 w-4" />
            </button>
          </form>
        </template>
      </div>
    </div>
  </div>
</template>