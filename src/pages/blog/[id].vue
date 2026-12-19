<script setup>
import { computed } from 'vue'
import { ChevronRight, Clock, Share2, ArrowLeft } from 'lucide-vue-next'

const route = useRoute()

const posts = {
  1: {
    title: 'How to save money shopping online in Nigeria',
    category: 'Shopping',
    date: '2024-12-10',
    readTime: '5 min',
    image: '/images/blog/save-money.jpg',
    content: `
      <p>Shopping online in Nigeria can be a great way to save money — but only if you know what you're doing. Here are practical tips to get the best deals without compromising on quality.</p>
      <h2>1. Compare prices across sellers</h2>
      <p>Never buy from the first seller you find. Spend a few minutes comparing prices across multiple stores. A little research can save you 10-30%.</p>
      <h2>2. Sign up for newsletters</h2>
      <p>Most stores offer exclusive discounts to newsletter subscribers. It's a small trade-off — your email in exchange for early access to sales and promo codes.</p>
      <h2>3. Shop during sales events</h2>
      <p>Black Friday, Cyber Monday, and holiday sales are the best times to buy. Plan ahead, add items to your wishlist, and wait for the discounts.</p>
      <h2>4. Use cashback and reward programs</h2>
      <p>Many payment providers and platforms offer cashback on purchases. It's essentially free money if you're going to buy anyway.</p>
      <h2>5. Read reviews before you buy</h2>
      <p>Reviews are your best defense against bad products. Look for patterns in feedback — not just the overall rating. A 4.5-star product with 500 reviews is more reliable than a 5-star product with 3.</p>
      <h2>6. Check shipping costs upfront</h2>
      <p>A cheap product with expensive shipping isn't a deal. Always check the total cost — including delivery — before you commit.</p>
      <h2>7. Look for free shipping thresholds</h2>
      <p>Many sellers offer free shipping above a certain amount. If you're close to the threshold, consider adding a small item to save on shipping.</p>
      <h2>Bottom line</h2>
      <p>Saving money online isn't about finding the cheapest option — it's about finding the best value. Prioritize quality, compare carefully, and don't fall for deals that seem too good to be true.</p>
    `
  }
  // ...add more blog posts
}

const post = computed(() => posts[Number(route.params.id)])

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Article not found' })
}

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
</script>

<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-10 sm:px-6 lg:px-10 lg:py-14 dark:bg-[#080B14]">
    <div class="mx-auto max-w-2xl">

      <!-- Breadcrumb -->
      <nav class="mb-8 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
        <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
        <ChevronRight class="h-3.5 w-3.5" />
        <NuxtLink to="/blog" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Blog</NuxtLink>
        <ChevronRight class="h-3.5 w-3.5" />
        <span class="truncate text-[#0F172A] dark:text-[#EDF1F7]">{{ post.title }}</span>
      </nav>

      <!-- Back -->
      <NuxtLink
        to="/blog"
        class="mb-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#64748B] transition hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#EDF1F7]"
      >
        <ArrowLeft class="h-4 w-4" />
        Back to blog
      </NuxtLink>

      <!-- Category + read time -->
      <div class="mb-4 flex items-center gap-3">
        <span class="rounded-full bg-[#2563EB]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
          {{ post.category }}
        </span>
        <span class="flex items-center gap-1 text-[12px] text-[#94A3B8] dark:text-[#64748B]">
          <Clock class="h-3 w-3" />
          {{ post.readTime }} read
        </span>
      </div>

      <!-- Title -->
      <h1 class="text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] sm:text-[36px] dark:text-[#EDF1F7]">
        {{ post.title }}
      </h1>

      <p class="mt-4 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
        {{ formatDate(post.date) }}
      </p>

      <!-- Featured image -->
      <div class="mt-8 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F3F4F6] dark:border-[#2E3548] dark:bg-[#1B202E]">
        <img :src="post.image" :alt="post.title" class="aspect-[16/9] w-full object-cover" />
      </div>

      <!-- Content -->
      <article
        class="prose prose-sm mt-8 max-w-none dark:prose-invert
               prose-headings:font-semibold prose-headings:tracking-[-0.01em]
               prose-headings:text-[#0F172A] dark:prose-headings:text-[#EDF1F7]
               prose-h2:mt-10 prose-h2:text-[20px]
               prose-p:leading-[1.7] prose-p:text-[#475569] dark:prose-p:text-[#94A3B8]
               prose-li:text-[#475569] dark:prose-li:text-[#94A3B8]"
        v-html="post.content"
      />

      <!-- Share -->
      <div class="mt-12 flex items-center justify-between border-t border-[#E5E7EB] pt-6 dark:border-[#2E3548]">
        <p class="text-[13px] font-medium text-[#64748B] dark:text-[#94A3B8]">
          Found this helpful? Share it →
        </p>
        <button
          type="button"
          class="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 text-[13px] font-semibold text-[#0F172A] transition hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
        >
          <Share2 class="h-3.5 w-3.5" />
          Share
        </button>
      </div>

    </div>
  </div>
</template>