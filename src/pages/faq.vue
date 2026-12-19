
<script setup>
import { ref, computed } from 'vue'
import { Search, ChevronDown } from 'lucide-vue-next'

const search = ref('')
const openId = ref(null)

const faqs = [
  {
    id: 1,
    category: 'Orders',
    q: 'How do I place an order?',
    a: 'Simply browse to the product you want, click "Add to cart", then proceed to checkout. Fill in your shipping details and payment method, then confirm your order. You\'ll receive a confirmation email with your order number.'
  },
  {
    id: 2,
    category: 'Orders',
    q: 'Can I modify or cancel my order?',
    a: 'You can modify or cancel your order within 1 hour of placing it, before it ships. Go to your order history, select the order, and click "Cancel". Once shipped, you\'ll need to wait for delivery and use our return process.'
  },
  {
    id: 3,
    category: 'Orders',
    q: 'How do I track my order?',
    a: 'Once your order ships, you\'ll receive a tracking number by email. You can also visit our Track Order page and enter your order ID to see real-time status updates.'
  },
  {
    id: 4,
    category: 'Shipping',
    q: 'When will my order arrive?',
    a: 'Standard delivery takes 2–3 business days in major cities and 4–7 business days in other areas. Express delivery is available in Lagos, Abuja, and Accra for next-day delivery.'
  },
  {
    id: 5,
    category: 'Shipping',
    q: 'Do you offer free shipping?',
    a: 'Yes! All orders over ₦50,000 qualify for free standard shipping. Orders under that amount have a flat ₦2,500 shipping fee.'
  },
  {
    id: 6,
    category: 'Shipping',
    q: 'Do you ship internationally?',
    a: 'We currently ship within Nigeria and Ghana. International shipping is coming soon — subscribe to our newsletter to be notified.'
  },
  {
    id: 7,
    category: 'Payments',
    q: 'What payment methods do you accept?',
    a: 'We accept credit/debit cards (Visa, Mastercard, Verve), bank transfers, and PayPal. All payments are securely encrypted.'
  },
  {
    id: 8,
    category: 'Payments',
    q: 'Is my payment information secure?',
    a: 'Yes. We use 256-bit SSL encryption for all transactions. We never store your full card details on our servers — they\'re processed by certified payment providers.'
  },
  {
    id: 9,
    category: 'Payments',
    q: 'Can I pay in my local currency?',
    a: 'Yes! We support NGN, GHS, and USD. Switch currencies from the header — prices update automatically across the site.'
  },
  {
    id: 10,
    category: 'Returns',
    q: 'What is your return policy?',
    a: 'You can return most items within 7 days of delivery, provided they\'re in original condition with all packaging. Some items (personal care, perishable goods) cannot be returned.'
  },
  {
    id: 11,
    category: 'Returns',
    q: 'How long does a refund take?',
    a: 'Once we receive your returned item, refunds are processed within 5 business days to your original payment method.'
  },
  {
    id: 12,
    category: 'Account',
    q: 'How do I create an account?',
    a: 'Click "Sign up" in the top-right corner. Enter your name, email, and a password. You\'ll be able to track orders, save addresses, and check out faster.'
  },
  {
    id: 13,
    category: 'Account',
    q: 'I forgot my password — what do I do?',
    a: 'Click "Forgot password?" on the sign-in page. We\'ll send a reset link to your registered email address.'
  },
  {
    id: 14,
    category: 'Account',
    q: 'How do I update my address?',
    a: 'Go to Account → Addresses. You can add, edit, or delete saved addresses there. Your default address is used for faster checkout.'
  }
]

const categories = computed(() => {
  const set = new Set(faqs.map(f => f.category))
  return ['All', ...set]
})

const activeCategory = ref('All')

const filtered = computed(() => {
  let list = faqs
  if (activeCategory.value !== 'All') {
    list = list.filter(f => f.category === activeCategory.value)
  }
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    list = list.filter(f =>
      f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
    )
  }
  return list
})

const toggle = (id) => {
  openId.value = openId.value === id ? null : id
}
</script>

<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-10 sm:px-6 lg:px-10 lg:py-14 dark:bg-[#080B14]">
    <div class=" max-w-3xl">

      <!-- Breadcrumb -->
      <nav class="mb-8 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
        <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
        <ChevronRight class="h-3.5 w-3.5" />
        <span class="text-[#0F172A] dark:text-[#EDF1F7]">FAQ</span>
      </nav>

      <!-- Header -->
      <div class="mb-8 text-center">
        <h1 class="text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] sm:text-[40px] dark:text-[#EDF1F7]">
          Frequently asked questions
        </h1>
        <p class="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          Find quick answers to common questions about orders, shipping, payments, and your account.
        </p>
      </div>

      <!-- Search -->
      <div class="relative mb-6">
        <Search class="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
        <input
          v-model="search"
          type="search"
          placeholder="Search questions…"
          class="h-12 w-full rounded-xl border border-[#E5E7EB] bg-white pl-11 pr-4 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15"
        />
      </div>

      <!-- Category chips -->
      <div class="mb-6 flex flex-wrap gap-2">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          @click="activeCategory = cat"
          class="rounded-full px-4 py-2 text-[13px] font-medium transition"
          :class="activeCategory === cat
            ? 'bg-[#2563EB] text-white dark:bg-[#3B82F6]'
            : 'bg-white text-[#475569] hover:bg-[#F3F4F6] dark:bg-[#121621] dark:text-[#94A3B8] dark:hover:bg-[#1B202E]'"
        >
          {{ cat }}
        </button>
      </div>

      <!-- FAQ list -->
      <div v-if="filtered.length === 0" class="rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-16 text-center dark:border-[#2E3548] dark:bg-[#121621]">
        <p class="text-[14px] font-medium text-[#0F172A] dark:text-[#EDF1F7]">
          No matching questions
        </p>
        <p class="mt-1 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
          Try a different search term
        </p>
      </div>

      <div v-else class="space-y-2">
        <div
          v-for="faq in filtered"
          :key="faq.id"
          class="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white transition dark:border-[#2E3548] dark:bg-[#121621]"
        >
          <button
            type="button"
            @click="toggle(faq.id)"
            :aria-expanded="openId === faq.id"
            class="flex w-full items-center justify-between gap-3 p-4 text-left transition hover:bg-[#F8FAFC] dark:hover:bg-[#1B202E]"
          >
            <span class="flex items-start gap-3">
              <span class="mt-0.5 rounded-md bg-[#2563EB]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
                {{ faq.category }}
              </span>
              <span class="text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                {{ faq.q }}
              </span>
            </span>
            <ChevronDown
              class="h-4 w-4 shrink-0 text-[#94A3B8] transition dark:text-[#64748B]"
              :class="{ 'rotate-180': openId === faq.id }"
            />
          </button>

          <Transition
            enter-active-class="transition duration-200"
            enter-from-class="opacity-0 -translate-y-1"
            leave-active-class="transition duration-150"
            leave-to-class="opacity-0"
          >
            <div v-if="openId === faq.id" class="border-t border-[#F3F4F6] p-4 dark:border-[#1B202E]">
              <p class="text-[14px] leading-[1.7] text-[#475569] dark:text-[#94A3B8]">
                {{ faq.a }}
              </p>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Still need help -->
      <div class="mt-10 rounded-2xl border border-[#E5E7EB] bg-white p-6 text-center dark:border-[#2E3548] dark:bg-[#121621]">
        <p class="text-[15px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
          Still need help?
        </p>
        <p class="mt-1 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
          Our support team is available 24/7
        </p>
        <NuxtLink
          to="/contact"
          class="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
        >
          Contact support
        </NuxtLink>
      </div>

    </div>
  </div>
</template>