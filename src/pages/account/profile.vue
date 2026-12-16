

<template>
  <div class="space-y-6 mb-40">

    <div>
      <h1 class="text-[24px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
        Profile settings
      </h1>
      <p class="mt-1 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
        Manage your personal information and security
      </p>
    </div>

    <!-- ===== Personal info ===== -->
    <form
      @submit.prevent="saveProfile"
      class="rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#2E3548] dark:bg-[#121621]"
    >
      <div class="mb-5">
        <h2 class="text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
          Personal information
        </h2>
        <p class="mt-0.5 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
          Update your name and email
        </p>
      </div>

      <div class="space-y-4">
        <!-- Name -->
        <div>
          <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
            Full name
          </label>
          <div class="relative">
            <User class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
            <input
              v-model="profile.name"
              type="text"
              :class="[
                'h-11 w-full rounded-lg border bg-white pl-10 pr-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]',
                profileErrors.name
                  ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                  : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
              ]"
            />
          </div>
          <p v-if="profileErrors.name" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
            {{ profileErrors.name }}
          </p>
        </div>

        <!-- Email -->
        <div>
          <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
            Email address
          </label>
          <div class="relative">
            <Mail class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
            <input
              v-model="profile.email"
              type="email"
              :class="[
                'h-11 w-full rounded-lg border bg-white pl-10 pr-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]',
                profileErrors.email
                  ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                  : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
              ]"
            />
          </div>
          <p v-if="profileErrors.email" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
            {{ profileErrors.email }}
          </p>
        </div>
      </div>

      <div class="mt-5 flex items-center justify-between">
        <Transition
          enter-active-class="transition duration-200"
          enter-from-class="opacity-0 translate-x-2"
          leave-active-class="transition duration-150"
          leave-to-class="opacity-0"
        >
          <span
            v-if="profileSaved"
            class="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#10B981] dark:text-[#34D399]"
          >
            <Check class="h-4 w-4" />
            Saved
          </span>
        </Transition>

        <button
          type="submit"
          :disabled="!profileDirty"
          class="ml-auto inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
        >
          <Save class="h-4 w-4" />
          Save changes
        </button>
      </div>
    </form>

    <!-- ===== Password ===== -->
    <form
      @submit.prevent="savePassword"
      class="rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#2E3548] dark:bg-[#121621]"
    >
      <div class="mb-5">
        <h2 class="text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
          Change password
        </h2>
        <p class="mt-0.5 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
          Update your account password
        </p>
      </div>

      <div class="space-y-4">
        <!-- Current -->
        <div>
          <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
            Current password
          </label>
          <div class="relative">
            <Lock class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
            <input
              v-model="password.current"
              :type="showCurrent ? 'text' : 'password'"
              :class="[
                'h-11 w-full rounded-lg border bg-white pl-10 pr-11 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]',
                passwordErrors.current
                  ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                  : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
              ]"
            />
            <button
              type="button"
              @click="showCurrent = !showCurrent"
              class="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#94A3B8] hover:bg-[#F3F4F6] dark:text-[#64748B] dark:hover:bg-[#1B202E]"
            >
              <Eye v-if="!showCurrent" class="h-4 w-4" />
              <EyeOff v-else class="h-4 w-4" />
            </button>
          </div>
          <p v-if="passwordErrors.current" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
            {{ passwordErrors.current }}
          </p>
        </div>

        <!-- New -->
        <div>
          <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
            New password
          </label>
          <div class="relative">
            <Lock class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
            <input
              v-model="password.new"
              :type="showNew ? 'text' : 'password'"
              :class="[
                'h-11 w-full rounded-lg border bg-white pl-10 pr-11 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]',
                passwordErrors.new
                  ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                  : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
              ]"
            />
            <button
              type="button"
              @click="showNew = !showNew"
              class="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#94A3B8] hover:bg-[#F3F4F6] dark:text-[#64748B] dark:hover:bg-[#1B202E]"
            >
              <Eye v-if="!showNew" class="h-4 w-4" />
              <EyeOff v-else class="h-4 w-4" />
            </button>
          </div>
          <p v-if="passwordErrors.new" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
            {{ passwordErrors.new }}
          </p>
        </div>

        <!-- Confirm -->
        <div>
          <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
            Confirm new password
          </label>
          <div class="relative">
            <Lock class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
            <input
              v-model="password.confirm"
              :type="showConfirm ? 'text' : 'password'"
              :class="[
                'h-11 w-full rounded-lg border bg-white pl-10 pr-11 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]',
                passwordErrors.confirm
                  ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                  : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
              ]"
            />
            <button
              type="button"
              @click="showConfirm = !showConfirm"
              class="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#94A3B8] hover:bg-[#F3F4F6] dark:text-[#64748B] dark:hover:bg-[#1B202E]"
            >
              <Eye v-if="!showConfirm" class="h-4 w-4" />
              <EyeOff v-else class="h-4 w-4" />
            </button>
          </div>
          <p v-if="passwordErrors.confirm" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
            {{ passwordErrors.confirm }}
          </p>
        </div>
      </div>

      <div class="mt-5 flex items-center justify-between">
        <Transition
          enter-active-class="transition duration-200"
          enter-from-class="opacity-0 translate-x-2"
          leave-active-class="transition duration-150"
          leave-to-class="opacity-0"
        >
          <span
            v-if="passwordSaved"
            class="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#10B981] dark:text-[#34D399]"
          >
            <Check class="h-4 w-4" />
            Password updated
          </span>
        </Transition>

        <button
          type="submit"
          class="ml-auto inline-flex h-10 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 text-[14px] font-semibold text-[#0F172A] transition hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white active:scale-[0.98] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#EDF1F7] dark:hover:bg-[#EDF1F7] dark:hover:text-[#0F172A]"
        >
          <Save class="h-4 w-4" />
          Update password
        </button>
      </div>
    </form>

  </div>
</template>


<script setup>
import { ref, reactive, computed } from 'vue'
import { User, Mail, Lock, Save, Check, Eye, EyeOff } from 'lucide-vue-next'

definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

const auth = useAuthStore()

const profile = reactive({
  name: auth.user?.name || '',
  email: auth.user?.email || ''
})

const profileErrors = reactive({ name: '', email: '' })
const profileSaved = ref(false)

const password = reactive({
  current: '',
  new: '',
  confirm: ''
})
const passwordErrors = reactive({ current: '', new: '', confirm: '' })
const passwordSaved = ref(false)
const showCurrent = ref(false)
const showNew = ref(false)
const showConfirm = ref(false)

const profileDirty = computed(
  () => profile.name !== auth.user?.name || profile.email !== auth.user?.email
)

const validateProfile = () => {
  profileErrors.name = ''
  profileErrors.email = ''
  if (!profile.name.trim()) profileErrors.name = 'Name is required'
  if (!profile.email.trim()) profileErrors.email = 'Email is required'
  else if (!/^\S+@\S+\.\S+$/.test(profile.email)) profileErrors.email = 'Invalid email'
  return !profileErrors.name && !profileErrors.email
}

const saveProfile = async () => {
  if (!validateProfile()) return
  // TODO: call API
  if (auth.user) {
    auth.user.name = profile.name
    auth.user.email = profile.email
  }
  profileSaved.value = true
  setTimeout(() => { profileSaved.value = false }, 2500)
}

const validatePassword = () => {
  passwordErrors.current = ''
  passwordErrors.new = ''
  passwordErrors.confirm = ''
  if (!password.current) passwordErrors.current = 'Required'
  if (!password.new) passwordErrors.new = 'Required'
  else if (password.new.length < 8) passwordErrors.new = 'At least 8 characters'
  if (!password.confirm) passwordErrors.confirm = 'Required'
  else if (password.new !== password.confirm) passwordErrors.confirm = 'Passwords do not match'
  return !passwordErrors.current && !passwordErrors.new && !passwordErrors.confirm
}

const savePassword = async () => {
  if (!validatePassword()) return
  // TODO: call API
  password.current = ''
  password.new = ''
  password.confirm = ''
  passwordSaved.value = true
  setTimeout(() => { passwordSaved.value = false }, 2500)
}
</script>