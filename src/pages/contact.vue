<script setup>
import { ref, reactive } from 'vue'
import {
  Mail, MessageSquare, Phone, MapPin, Clock, Send, Check,
  ChevronRight, Headphones, ShieldCheck, Twitter, Instagram,
  Facebook, Youtube
} from 'lucide-vue-next'

const form = reactive({
  name: '',
  email: '',
  subject: 'general',
  message: ''
})

const errors = reactive({ name: '', email: '', message: '' })
const submitted = ref(false)
const sending = ref(false)

const subjects = [
  { value: 'general',     label: 'General inquiry' },
  { value: 'order',       label: 'Order issue' },
  { value: 'returns',     label: 'Returns & refunds' },
  { value: 'product',     label: 'Product question' },
  { value: 'partnership', label: 'Partnership / business' }
]

const validate = () => {
  errors.name = ''
  errors.email = ''
  errors.message = ''

  if (!form.name.trim()) errors.name = 'Name is required'
  if (!form.email.trim()) errors.email = 'Email is required'
  else if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Enter a valid email'
  if (!form.message.trim()) errors.message = 'Message is required'
  else if (form.message.trim().length < 10) errors.message = 'Message is too short'

  return !errors.name && !errors.email && !errors.message
}

const submit = async () => {
  if (!validate()) return
  sending.value = true
  await new Promise(r => setTimeout(r, 800))
  sending.value = false
  submitted.value = true
}

const reset = () => {
  form.name = ''
  form.email = ''
  form.subject = 'general'
  form.message = ''
  submitted.value = false
}

const contactChannels = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@emox.com',
    href: 'mailto:hello@emox.com',
    desc: 'We reply within 24 hours'
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+234 800 000 0000',
    href: 'tel:+2348000000000',
    desc: 'Mon–Fri, 9am – 6pm WAT'
  },
  {
    icon: MessageSquare,
    label: 'Live chat',
    value: 'Start a chat',
    href: '#',
    desc: 'Available 24/7'
  }
]

const socials = [
  { name: 'Twitter',   href: '#', icon: Twitter },
  { name: 'Instagram', href: '#', icon: Instagram },
  { name: 'Facebook',  href: '#', icon: Facebook },
  { name: 'YouTube',   href: '#', icon: Youtube }
]
</script>

<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-8 sm:px-6 lg:px-10 lg:py-12 dark:bg-[#080B14]">
    <div class="mx-auto max-w-[1200px]">

      <!-- Breadcrumb -->
      <nav class="mb-6 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
        <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
        <ChevronRight class="h-3.5 w-3.5" />
        <span class="text-[#0F172A] dark:text-[#EDF1F7]">Contact</span>
      </nav>

      <!-- Header -->
      <div class="mb-10 text-center">
        <h1 class="text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] sm:text-[40px] dark:text-[#EDF1F7]">
          Get in touch
        </h1>
        <p class="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          Have a question, concern, or just want to say hello? We're here to help.
        </p>
      </div>

      <!-- Two column -->
      <div class="grid gap-6 lg:grid-cols-[1fr_360px]">

        <!-- ===== Contact form ===== -->
        <div class="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 dark:border-[#2E3548] dark:bg-[#121621]">

          <!-- Success state -->
          <Transition
            enter-active-class="transition duration-300"
            enter-from-class="opacity-0 scale-95"
          >
            <div v-if="submitted" class="flex flex-col items-center justify-center py-12 text-center">
              <div class="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#10B981]/10 dark:bg-[#34D399]/10">
                <div class="flex h-12 w-12 items-center justify-center rounded-full bg-[#10B981] dark:bg-[#34D399]">
                  <Check class="h-6 w-6 text-white dark:text-[#080B14]" stroke-width="3" />
                </div>
              </div>
              <h2 class="text-[20px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
                Message sent!
              </h2>
              <p class="mt-2 max-w-sm text-[14px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                Thanks for reaching out. We'll get back to you within 24 hours at <span class="font-semibold">{{ form.email }}</span>.
              </p>
              <button
                type="button"
                @click="reset"
                class="mt-6 inline-flex h-10 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 text-[13px] font-semibold text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
              >
                Send another message
              </button>
            </div>
          </Transition>

          <!-- Form -->
          <form v-if="!submitted" @submit.prevent="submit" class="space-y-5">
            <h2 class="text-[18px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
              Send us a message
            </h2>

            <!-- Name + Email -->
            <div class="grid gap-4 sm:grid-cols-2">
              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  Your name
                </label>
                <input
                  v-model="form.name"
                  type="text"
                  placeholder="John Doe"
                  :class="[
                    'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                    errors.name
                      ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                      : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                  ]"
                />
                <p v-if="errors.name" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                  {{ errors.name }}
                </p>
              </div>

              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  Email address
                </label>
                <input
                  v-model="form.email"
                  type="email"
                  placeholder="you@example.com"
                  :class="[
                    'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                    errors.email
                      ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                      : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                  ]"
                />
                <p v-if="errors.email" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                  {{ errors.email }}
                </p>
              </div>
            </div>

            <!-- Subject -->
            <div>
              <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                Subject
              </label>
              <div class="relative">
                <select
                  v-model="form.subject"
                  class="h-11 w-full cursor-pointer appearance-none rounded-lg border border-[#E5E7EB] bg-white px-3.5 pr-10 text-[14px] text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15"
                >
                  <option v-for="s in subjects" :key="s.value" :value="s.value">
                    {{ s.label }}
                  </option>
                </select>
                <ChevronRight class="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-[#94A3B8] dark:text-[#64748B]" />
              </div>
            </div>

            <!-- Message -->
            <div>
              <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                Message
              </label>
              <textarea
                v-model="form.message"
                rows="5"
                placeholder="Tell us how we can help…"
                :class="[
                  'w-full rounded-lg border bg-white px-3.5 py-3 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B] resize-y',
                  errors.message
                    ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                    : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                ]"
              />
              <p v-if="errors.message" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                {{ errors.message }}
              </p>
            </div>

            <!-- Submit -->
            <button
              type="submit"
              :disabled="sending"
              class="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 sm:w-auto dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
            >
              {{ sending ? 'Sending…' : 'Send message' }}
              <Send v-if="!sending" class="h-4 w-4" />
            </button>
          </form>
        </div>

        <!-- ===== Side: contact info ===== -->
        <div class="space-y-4">

          <!-- Contact channels -->
          <div class="space-y-2.5">
            <a
              v-for="channel in contactChannels"
              :key="channel.label"
              :href="channel.href"
              class="group flex items-start gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 transition hover:border-[#2563EB]/30 hover:shadow-sm dark:border-[#2E3548] dark:bg-[#121621] dark:hover:border-[#3B82F6]/40"
            >
              <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
                <component :is="channel.icon" class="h-[18px] w-[18px]" />
              </div>
              <div class="min-w-0 flex-1">
                <p class="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B]">
                  {{ channel.label }}
                </p>
                <p class="mt-0.5 text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  {{ channel.value }}
                </p>
                <p class="mt-0.5 text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                  {{ channel.desc }}
                </p>
              </div>
            </a>
          </div>

          <!-- Support card -->
          <div class="rounded-2xl border border-[#E5E7EB] bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE]/60 p-5 ring-1 ring-[#BFDBFE] dark:border-[#2E3548] dark:from-[#1E3A8A]/30 dark:to-[#1E3A8A]/10 dark:ring-[#3B82F6]/20">
            <div class="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#DBEAFE] text-[#2563EB] dark:bg-[#3B82F6]/20 dark:text-[#60A5FA]">
              <Headphones class="h-[18px] w-[18px]" />
            </div>
            <h3 class="text-[15px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              Need urgent help?
            </h3>
            <p class="mt-1 text-[13px] leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              Our live chat is available 24/7 for immediate assistance with your order.
            </p>
            <button
              type="button"
              class="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#2563EB] transition hover:gap-2 dark:text-[#60A5FA]"
            >
              Start live chat <span aria-hidden="true">→</span>
            </button>
          </div>

          <!-- Social -->
          <div class="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]">
            <h3 class="mb-3 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B]">
              Follow us
            </h3>
            <div class="flex gap-2">
              <a
                v-for="social in socials"
                :key="social.name"
                :href="social.href"
                :aria-label="social.name"
                class="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#475569] transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#94A3B8] dark:hover:border-[#3B82F6] dark:hover:bg-[#3B82F6] dark:hover:text-white"
              >
                <component :is="social.icon" class="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>