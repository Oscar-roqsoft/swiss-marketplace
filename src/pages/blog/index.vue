<script setup>
import { ref, computed } from 'vue'
import { ChevronRight, Clock, ArrowRight, Search } from 'lucide-vue-next'

const search = ref('')
const activeCategory = ref('All')

const posts = [
  {
    id: 1,
    title: 'How to save money shopping online in Nigeria',
    excerpt: 'Practical tips to get the best deals without compromising on quality.',
    category: 'Shopping',
    date: '2024-12-10',
    readTime: '5 min',
    image: '/images/blog/save-money.jpg',
    featured: true
  },
  {
    id: 2,
    title: 'The ultimate guide to buying electronics online',
    excerpt: 'What to look for when buying tech products — warranty, reviews, seller reputation.',
    category: 'Electronics',
    date: '2024-12-05',
    readTime: '8 min',
    image: '/images/blog/electronics.jpg'
  },
  {
    id: 3,
    title: 'Fashion trends you need to know for 2025',
    excerpt: 'From sustainable fabrics to bold colors — what\'s coming next year.',
    category: 'Fashion',
    date: '2024-11-28',
    readTime: '6 min',
    image: '/images/blog/fashion-2025.jpg'
  },
  {
    id: 4,
    title: 'How to choose the right running shoes',
    excerpt: 'A beginner\'s guide to finding footwear that fits your stride.',
    category: 'Sports',
    date: '2024-11-20',
    readTime: '7 min',
    image: '/images/blog/running-shoes.jpg'
  },
  {
    id: 5,
    title: 'Setting up your home office on a budget',
    excerpt: 'Everything you need for a comfortable, productive workspace.',
    category: 'Home',
    date: '2024-11-12',
    readTime: '5 min',
    image: '/images/blog/home-office.jpg'
  },
  {
    id: 6,
    title: 'Skincare basics everyone should know',
    excerpt: 'A simple routine to help you build a healthy skincare habit.',
    category: 'Beauty',
    date: '2024-11-05',
    readTime: '4 min',
    image: '/images/blog/skincare.jpg'
  }
]

const categories = computed(() => {
  const set = new Set(posts.map(p => p.category))
  return ['All', ...set]
})

const filtered = computed(() => {
  let list = posts
  if (activeCategory.value !== 'All') {
    list = list.filter(p => p.category === activeCategory.value)
  }
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    list = list.filter(p =>
      p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)
    )
  }
  return list
})

const featured = computed(() => posts.find(p => p.featured))
const rest = computed(() => filtered.value.filter(p => !p.featured))

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
</script>

<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-10 sm:px-6 lg:px-10 lg:py-14 dark:bg-[#080B14]">
    <div class="mx-auto max-w-5xl">

      <!-- Breadcrumb -->
      <nav class="mb-8 flex items-center gap-2 text-[13px] font-medium text-[#94A3B8] dark:text-[#64748B]">
        <NuxtLink to="/" class="transition hover:text-[#0F172A] dark:hover:text-[#EDF1F7]">Home</NuxtLink>
        <ChevronRight class="h-3.5 w-3.5" />
        <span class="text-[#0F172A] dark:text-[#EDF1F7]">Blog</span>
      </nav>

      <!-- Header -->
      <div class="mb-10">
        <h1 class="text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] sm:text-[40px] dark:text-[#EDF1F7]">
          The e.mox blog
        </h1>
        <p class="mt-3 max-w-lg text-[15px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          Guides, tips, and inspiration for smarter shopping.
        </p>
      </div>

      <!-- Search + filter -->
      <div class="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div class="relative flex-1">
          <Search class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8] dark:text-[#64748B]" />
          <input
            v-model="search"
            type="search"
            placeholder="Search articles…"
            class="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white pl-10 pr-4 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15"
          />
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            @click="activeCategory = cat"
            class="rounded-full px-3.5 py-2 text-[12px] font-medium transition"
            :class="activeCategory === cat
              ? 'bg-[#2563EB] text-white dark:bg-[#3B82F6]'
              : 'bg-white text-[#475569] hover:bg-[#F3F4F6] dark:bg-[#121621] dark:text-[#94A3B8] dark:hover:bg-[#1B202E]'"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Featured post -->
      <NuxtLink
        v-if="featured && activeCategory === 'All' && !search"
        :to="`/blog/${featured.id}`"
        class="group mb-10 block overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition hover:border-[#2563EB]/30 hover:shadow-lg dark:border-[#2E3548] dark:bg-[#121621] dark:hover:border-[#3B82F6]/40"
      >
        <div class="grid sm:grid-cols-2">
          <div class="relative aspect-[16/10] overflow-hidden bg-[#F3F4F6] dark:bg-[#1B202E] sm:aspect-auto">
            <img
              :src="featured.image"
              :alt="featured.title"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div class="flex flex-col justify-center p-6 sm:p-8">
            <div class="mb-3 inline-flex items-center gap-2">
              <span class="rounded-full bg-[#2563EB]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
                Featured
              </span>
              <span class="text-[11px] font-medium uppercase tracking-wider text-[#94A3B8] dark:text-[#64748B]">
                {{ featured.category }}
              </span>
            </div>
            <h2 class="text-[22px] font-bold leading-tight tracking-[-0.01em] text-[#0F172A] transition group-hover:text-[#2563EB] dark:text-[#EDF1F7] dark:group-hover:text-[#60A5FA]">
              {{ featured.title }}
            </h2>
            <p class="mt-3 text-[14px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              {{ featured.excerpt }}
            </p>
            <div class="mt-5 flex items-center gap-3 text-[12px] text-[#94A3B8] dark:text-[#64748B]">
              <span>{{ formatDate(featured.date) }}</span>
              <span>·</span>
              <span class="flex items-center gap-1">
                <Clock class="h-3 w-3" />
                {{ featured.readTime }} read
              </span>
            </div>
            <span class="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              Read article
              <ArrowRight class="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </NuxtLink>

      <!-- Grid -->
      <div v-if="rest.length === 0" class="rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-16 text-center dark:border-[#2E3548] dark:bg-[#121621]">
        <p class="text-[14px] font-medium text-[#0F172A] dark:text-[#EDF1F7]">
          No matching articles
        </p>
        <p class="mt-1 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
          Try a different search term or category
        </p>
      </div>

      <div v-else class="grid gap-6 sm:grid-cols-2">
        <NuxtLink
          v-for="post in rest"
          :key="post.id"
          :to="`/blog/${post.id}`"
          class="group overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition hover:-translate-y-1 hover:border-[#2563EB]/30 hover:shadow-lg dark:border-[#2E3548] dark:bg-[#121621] dark:hover:border-[#3B82F6]/40"
        >
          <div class="relative aspect-[16/10] overflow-hidden bg-[#F3F4F6] dark:bg-[#1B202E]">
            <img
              :src="post.image"
              :alt="post.title"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span class="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0F172A] backdrop-blur-sm dark:bg-[#121621]/90 dark:text-[#EDF1F7]">
              {{ post.category }}
            </span>
          </div>
          <div class="p-5">
            <h3 class="text-[16px] font-bold leading-snug tracking-[-0.01em] text-[#0F172A] transition group-hover:text-[#2563EB] dark:text-[#EDF1F7] dark:group-hover:text-[#60A5FA]">
              {{ post.title }}
            </h3>
            <p class="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              {{ post.excerpt }}
            </p>
            <div class="mt-4 flex items-center gap-3 text-[11px] text-[#94A3B8] dark:text-[#64748B]">
              <span>{{ formatDate(post.date) }}</span>
              <span>·</span>
              <span class="flex items-center gap-1">
                <Clock class="h-3 w-3" />
                {{ post.readTime }}
              </span>
            </div>
          </div>
        </NuxtLink>
      </div>

    </div>
  </div>
</template>