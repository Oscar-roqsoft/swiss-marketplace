<template>
    <Transition name="modal">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-[100] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Write a review"
      >
        <!-- Backdrop -->
        <Transition name="backdrop" appear>
          <div
            v-if="modelValue"
            class="absolute inset-0 bg-black/50 backdrop-blur-sm dark:bg-black/70"
            @click="close"
          />
        </Transition>
  
        <!-- Panel -->
        <Transition name="panel" appear>
          <div
            v-if="modelValue"
            class="relative w-full max-w-[520px] overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-[#121621]"
          >
            <!-- Header -->
            <div class="flex items-center justify-between border-b border-[#E5E7EB] p-5 dark:border-[#2E3548]">
              <div>
                <h2 class="text-[17px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
                  Write a review
                </h2>
                <p class="mt-0.5 text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                  {{ productName }}
                </p>
              </div>
              <button
                type="button"
                @click="close"
                aria-label="Close"
                class="rounded-lg p-2 text-[#475569] transition hover:bg-[#F3F4F6] hover:text-[#0F172A] active:scale-95 dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
              >
                <X class="h-5 w-5" />
              </button>
            </div>
  
            <!-- Body -->
            <form @submit.prevent="submit" class="space-y-5 p-5">
  
              <!-- Rating -->
              <div>
                <label class="mb-2 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  Your rating
                </label>
                <div class="flex items-center gap-1">
                  <button
                    v-for="i in 5"
                    :key="i"
                    type="button"
                    @click="rating = i"
                    :aria-label="`${i} star${i > 1 ? 's' : ''}`"
                    class="rounded-md p-1 transition hover:scale-110 active:scale-95"
                  >
                    <Star
                      class="h-7 w-7 transition"
                      :class="i <= rating
                        ? 'fill-[#FBBF24] text-[#FBBF24]'
                        : 'fill-[#E5E7EB] text-[#E5E7EB] dark:fill-[#2E3548] dark:text-[#2E3548]'"
                    />
                  </button>
                </div>
                <p class="mt-1.5 text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                  {{ ratingLabels[rating] || 'Tap a star to rate' }}
                </p>
              </div>
  
              <!-- Title -->
              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  Review title
                </label>
                <input
                  v-model="title"
                  type="text"
                  placeholder="Summarize your experience"
                  maxlength="80"
                  :class="[
                    'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                    errors.title
                      ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                      : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                  ]"
                />
                <p v-if="errors.title" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                  {{ errors.title }}
                </p>
              </div>
  
              <!-- Body -->
              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  Your review
                </label>
                <textarea
                  v-model="body"
                  rows="5"
                  placeholder="What did you like or dislike? How was the quality?"
                  maxlength="500"
                  :class="[
                    'w-full resize-y rounded-lg border bg-white px-3.5 py-3 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                    errors.body
                      ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                      : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                  ]"
                />
                <div class="mt-1 flex items-center justify-between">
                  <p v-if="errors.body" class="text-[12px] text-[#EF4444] dark:text-[#F87171]">
                    {{ errors.body }}
                  </p>
                  <span class="ml-auto text-[11px] text-[#94A3B8] dark:text-[#64748B]">
                    {{ body.length }} / 500
                  </span>
                </div>
              </div>
  
              <!-- Footer -->
              <div class="flex justify-end gap-2 border-t border-[#F3F4F6] pt-5 dark:border-[#1B202E]">
                <button
                  type="button"
                  @click="close"
                  class="inline-flex h-10 items-center rounded-lg border border-[#E5E7EB] bg-white px-5 text-[13px] font-semibold text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  class="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
                >
                  <Send class="h-4 w-4" />
                  Submit review
                </button>
              </div>
            </form>
          </div>
        </Transition>
      </div>
    </Transition>
  </template>
  
  <script setup>
  import { ref, reactive, watch } from 'vue'
  import { Star, X, Send } from 'lucide-vue-next'
  
  const props = defineProps({
    modelValue:  { type: Boolean, default: false },
    productId:   { type: Number, required: true },
    productName: { type: String, default: '' }
  })
  
  const emit = defineEmits(['update:modelValue', 'submitted'])
  
  const auth = useAuthStore()
  const reviewsStore = useReviewsStore()
  
  const rating = ref(0)
  const title = ref('')
  const body = ref('')
  const errors = reactive({ title: '', body: '' })
  
  const ratingLabels = {
    1: 'Poor',
    2: 'Fair',
    3: 'Good',
    4: 'Very good',
    5: 'Excellent'
  }
  
  // Reset when opened
  watch(() => props.modelValue, (open) => {
    if (open) {
      rating.value = 0
      title.value = ''
      body.value = ''
      errors.title = ''
      errors.body = ''
    }
  })
  
  // Lock scroll while open
  watch(() => props.modelValue, (open) => {
    if (typeof document === 'undefined') return
    document.body.style.overflow = open ? 'hidden' : ''
  })
  
  const close = () => emit('update:modelValue', false)
  
  const validate = () => {
    errors.title = ''
    errors.body = ''
    if (rating.value < 1) return false
    if (!title.value.trim()) errors.title = 'Add a short title'
    if (!body.value.trim()) errors.body = 'Write your review'
    else if (body.value.trim().length < 20) errors.body = 'Review must be at least 20 characters'
    return !errors.title && !errors.body
  }
  
  const submit = () => {
    if (!validate()) return
  
    const name = auth.user?.name || 'Anonymous'
    const initials = name.split(' ').filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase() || 'A'
  
    reviewsStore.add({
      productId: props.productId,
      userId: auth.user?.id || 0,
      name,
      initials,
      color: '#3B82F6',
      rating: rating.value,
      verified: auth.isAuthenticated,
      title: title.value.trim(),
      body: body.value.trim(),
      helpful: 0
    })
  
    emit('submitted')
    close()
  }
  </script>
  
  <style scoped>
  .modal-enter-active,
  .modal-leave-active { transition: none; }
  
  .backdrop-enter-active { transition: opacity 0.2s ease-out; }
  .backdrop-leave-active { transition: opacity 0.15s ease-in; }
  .backdrop-enter-from,
  .backdrop-leave-to { opacity: 0; }
  
  .panel-enter-active { transition: opacity 0.25s ease, transform 0.25s ease; }
  .panel-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
  .panel-enter-from,
  .panel-leave-to { opacity: 0; transform: scale(0.95) translateY(8px); }
  </style>