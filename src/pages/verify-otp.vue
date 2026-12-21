<script setup>
import { ref, computed, onMounted } from 'vue'
import { ArrowLeft, Mail, ShieldCheck, AlertCircle } from 'lucide-vue-next'
import { useAuthActions } from '~/composables/actions/auth'
 import { useRouter } from 'vue-router'
    import { useAuthStore } from '@/stores/auth'

definePageMeta({ layout: 'blank' })

const auth = useAuthStore()
const actions = useAuthActions()
const route = useRoute()

const email = computed(() => String(route.query.email || ''))

const otp = ref(['', '', '', '', '', ''])
const inputRefs = ref([])
const touched = ref(false)
const errors = ref('')
const resending = ref(false)

onMounted(() => {
  if (!email.value) {
    navigateTo('/login')
    return
  }
  inputRefs.value[0]?.focus()
})

const code = computed(() => otp.value.join(''))

const handleInput = (i, e) => {
  const target = e.target 
  const val = target.value.replace(/\D/g, '').slice(-1)
  otp.value[i] = val
  target.value = val
  if (val && i < 5) inputRefs.value[i + 1]?.focus()
}

const handleKeydown = (i, e) => {
  if (e.key === 'Backspace' && !otp.value[i] && i > 0) {
    inputRefs.value[i - 1]?.focus()
  }
}

const handlePaste = (e) => {
  e.preventDefault()
  const text = e.clipboardData?.getData('text') || ''
  const digits = text.replace(/\D/g, '').slice(0, 6).split('')
  digits.forEach((d, i) => (otp.value[i] = d))
  if (digits.length === 6) inputRefs.value[5]?.focus()
}

const submit = async () => {
  touched.value = true
  errors.value = ''

  if (code.value.length < 6) {
    errors.value = 'Please enter the 6-digit code'
    return
  }

  const res = await actions.verifyOTP({ email: email.value, otp: code.value })

  if (res.success) {
    const redirect = route.query.redirect?.toString() || '/'
    await navigateTo(redirect)
  } else {
    errors.value = res.message || 'Verification failed'
  }
}

const resend = async () => {
  resending.value = true
  await actions.resendOTP(email.value)
  resending.value = false
  otp.value = ['', '', '', '', '', '']
  errors.value = ''
  inputRefs.value[0]?.focus()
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

        <div class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
          <Mail class="h-6 w-6" />
        </div>

        <h1 class="text-center text-[22px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
          Verify your email
        </h1>
        <p class="mt-2 text-center text-[14px] text-[#64748B] dark:text-[#94A3B8]">
          We sent a 6-digit code to
          <span class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">{{ email }}</span>
        </p>

        <div
          v-if="errors || auth.error"
          class="mt-5 flex items-start gap-2 rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/5 px-3 py-2.5 text-[13px] text-[#EF4444] dark:border-[#F87171]/30 dark:bg-[#F87171]/10 dark:text-[#F87171]"
        >
          <AlertCircle class="mt-0.5 h-4 w-4 shrink-0" />
          <span>{{ errors || auth.error }}</span>
        </div>

        <form @submit.prevent="submit" class="mt-6">
          <div class="flex justify-center gap-2 sm:gap-3">
            <input
              v-for="(digit, i) in otp"
              :key="i"
              :ref="(el) => { if (el) inputRefs[i] = el }"
              :value="digit"
              type="text"
              inputmode="numeric"
              maxlength="1"
              @input="handleInput(i, $event)"
              @keydown="handleKeydown(i, $event)"
              @paste="handlePaste"
              class="h-14 w-12 rounded-lg border-2 bg-white text-center text-[20px] font-bold tabular-nums text-[#0F172A] outline-none transition
                     focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10
                     dark:bg-[#1B202E] dark:text-[#EDF1F7]
                     dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15"
              :class="touched && !digit
                ? 'border-[#EF4444]/50 dark:border-[#F87171]/50'
                : digit
                  ? 'border-[#2563EB] dark:border-[#3B82F6]'
                  : 'border-[#E5E7EB] dark:border-[#2E3548]'"
            />
          </div>

          <button
            type="submit"
            :disabled="auth.loading || code.length < 6"
            class="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
          >
            <ShieldCheck class="h-4 w-4" />
            {{ auth.loading ? 'Verifying…' : 'Verify email' }}
          </button>
        </form>

        <div class="mt-6 text-center">
          <p class="text-[13px] text-[#64748B] dark:text-[#94A3B8]">
            Didn't receive the code?
          </p>
          <button
            type="button"
            :disabled="resending"
            @click="resend"
            class="mt-1 text-[13px] font-semibold text-[#2563EB] transition hover:text-[#1D4ED8] disabled:opacity-50 dark:text-[#60A5FA]"
          >
            {{ resending ? 'Sending…' : 'Resend code' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>