<template>
    <Transition name="modal">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-[100] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
      >
        <div
          class="absolute inset-0 bg-black/50 backdrop-blur-sm"
          @click="close"
        />
  
        <div
          class="relative max-h-[90vh] w-full max-w-[640px] overflow-y-auto rounded-2xl bg-white shadow-2xl"
        >
          <!-- Header -->
          <div class="sticky top-0 z-10 flex items-center justify-between border-b border-[#E5E7EB] bg-white p-5">
            <h2 class="text-[17px] font-bold text-[#0F172A]">
              {{ editing ? 'Edit product' : 'Create product' }}
            </h2>
            <button
              @click="close"
              aria-label="Close"
              class="rounded-lg p-2 text-[#475569] hover:bg-[#F3F4F6]"
            >
              <X class="h-5 w-5" />
            </button>
          </div>
  
          <!-- Form -->
          <form @submit.prevent="submit" class="space-y-4 p-5">
  
            <div>
              <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A]">
                Product name *
              </label>
              <input
                v-model="form.name"
                type="text"
                :class="[
                  'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4',
                  errors.name
                    ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10'
                    : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10',
                ]"
              />
              <p v-if="errors.name" class="mt-1 text-[12px] text-[#EF4444]">
                {{ errors.name }}
              </p>
            </div>
  
            <div>
              <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A]">
                Description *
              </label>
              <textarea
                v-model="form.description"
                rows="3"
                :class="[
                  'w-full resize-y rounded-lg border bg-white px-3.5 py-3 text-[14px] text-[#0F172A] outline-none transition focus:ring-4',
                  errors.description
                    ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10'
                    : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10',
                ]"
              />
              <p v-if="errors.description" class="mt-1 text-[12px] text-[#EF4444]">
                {{ errors.description }}
              </p>
            </div>
  
            <div class="grid gap-4 sm:grid-cols-2">
              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A]">
                  Category *
                </label>
                <select
                  v-model="form.category"
                  :class="[
                    'h-11 w-full cursor-pointer rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4',
                    errors.category
                      ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10'
                      : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10',
                  ]"
                >
                  <option value="">Select category</option>
                  <option v-for="c in categories" :key="c.id" :value="c.id">
                    {{ c.name }}
                  </option>
                </select>
                <p v-if="errors.category" class="mt-1 text-[12px] text-[#EF4444]">
                  {{ errors.category }}
                </p>
              </div>
  
              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A]">
                  Brand
                </label>
                <input
                  v-model="form.brand"
                  type="text"
                  class="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                />
              </div>
            </div>
  
            <div class="grid gap-4 sm:grid-cols-3">
              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A]">
                  Price (₦) *
                </label>
                <input
                  v-model.number="form.price"
                  type="number"
                  min="0"
                  :class="[
                    'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] tabular-nums text-[#0F172A] outline-none transition focus:ring-4',
                    errors.price
                      ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10'
                      : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10',
                  ]"
                />
                <p v-if="errors.price" class="mt-1 text-[12px] text-[#EF4444]">
                  {{ errors.price }}
                </p>
              </div>
  
              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A]">
                  Old price (₦)
                </label>
                <input
                  v-model.number="form.oldPrice"
                  type="number"
                  min="0"
                  class="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-[14px] tabular-nums text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                />
              </div>
  
              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A]">
                  Stock *
                </label>
                <input
                  v-model.number="form.stock"
                  type="number"
                  min="0"
                  class="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-[14px] tabular-nums text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                />
              </div>
            </div>
  
            <div>
              <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A]">
                Image URL *
              </label>
              <input
                v-model="form.image"
                type="url"
                placeholder="https://..."
                :class="[
                  'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4',
                  errors.image
                    ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10'
                    : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10',
                ]"
              />
              <p v-if="errors.image" class="mt-1 text-[12px] text-[#EF4444]">
                {{ errors.image }}
              </p>
            </div>
  
            <div>
              <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A]">
                Badge (optional)
              </label>
              <input
                v-model="form.badge"
                type="text"
                placeholder="e.g. New, Popular, Hot"
                class="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
              />
            </div>
  
            <!-- Flags -->
            <div class="space-y-2 rounded-lg border border-[#E5E7EB] p-3.5">
              <label class="flex cursor-pointer items-center gap-2 text-[13px] text-[#0F172A]">
                <input
                  type="checkbox"
                  v-model="form.isNew"
                  class="h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB]"
                />
                <span class="font-medium">Mark as new arrival</span>
              </label>
              <label class="flex cursor-pointer items-center gap-2 text-[13px] text-[#0F172A]">
                <input
                  type="checkbox"
                  v-model="form.isBestSeller"
                  class="h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB]"
                />
                <span class="font-medium">Show in Best Sellers</span>
              </label>
              <label class="flex cursor-pointer items-center gap-2 text-[13px] text-[#0F172A]">
                <input
                  type="checkbox"
                  v-model="form.isDeal"
                  class="h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB]"
                />
                <span class="font-medium">Show in Deals</span>
              </label>
            </div>
  
            <div class="flex justify-end gap-2 border-t border-[#F3F4F6] pt-5">
              <button
                type="button"
                @click="close"
                class="inline-flex h-10 items-center rounded-lg border border-[#E5E7EB] bg-white px-5 text-[13px] font-semibold text-[#0F172A] transition hover:border-[#94A3B8]"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="saving"
                class="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] disabled:opacity-70"
              >
                <Save class="h-4 w-4" />
                {{ saving ? 'Saving…' : editing ? 'Update' : 'Create' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </template>
  
  <script setup>
  import { reactive, ref, watch } from 'vue'
  import { X, Save } from 'lucide-vue-next'
  
  const props = defineProps({
    modelValue: { type: Boolean, required: true },
    product:    { type: Object, default: null },
    categories: { type: Array, required: true },
  })
  
  const emit = defineEmits(['update:modelValue', 'saved'])
  
  const saving = ref(false)
  
  const form = reactive({
    name: '',
    description: '',
    category: '',
    brand: '',
    price: null ,
    oldPrice: null ,
    stock: 0,
    image: '',
    badge: '',
    isNew: false,
    isBestSeller: false,
    isDeal: false,
  })
  
  const errors = reactive({
    name: '', description: '', category: '', price: '', image: '',
  })
  
  const editing = ref(false)
  
  watch(
    () => props.modelValue,
    (open) => {
      if (!open) return
  
      if (props.product) {
        editing.value = true
        Object.assign(form, {
          name: props.product.name || '',
          description: props.product.description || '',
          category: props.product.category?.id || props.product.category || '',
          brand: props.product.brand || '',
          price: props.product.price ?? null,
          oldPrice: props.product.oldPrice ?? null,
          stock: props.product.stock ?? 0,
          image: props.product.image || '',
          badge: props.product.badge || '',
          isNew: !!props.product.isNew,
          isBestSeller: !!props.product.isBestSeller,
          isDeal: !!props.product.isDeal,
        })
      } else {
        editing.value = false
        Object.assign(form, {
          name: '',
          description: '',
          category: '',
          brand: '',
          price: null,
          oldPrice: null,
          stock: 0,
          image: '',
          badge: '',
          isNew: false,
          isBestSeller: false,
          isDeal: false,
        })
      }
  
      Object.keys(errors).forEach((k) => ((errors)[k] = ''))
    }
  )
  
  const validate = () => {
    Object.keys(errors).forEach((k) => ((errors)[k] = ''))
  
    if (!form.name.trim()) errors.name = 'Name is required'
    if (!form.description.trim()) errors.description = 'Description is required'
    if (!form.category) errors.category = 'Category is required'
    if (form.price === null || form.price === undefined || form.price < 0) {
      errors.price = 'Valid price required'
    }
    if (!form.image.trim()) errors.image = 'Image URL required'
  
    return Object.values(errors).every((e) => !e)
  }
  
  const close = () => emit('update:modelValue', false)
  
  const submit = async () => {
    if (!validate()) return
    saving.value = true
  
    try {
      const payload = { ...form }
      emit('saved', { editing: editing.value, payload })
    } finally {
      saving.value = false
    }
  }
  </script>
  
  <style scoped>
  .modal-enter-active, .modal-leave-active { transition: opacity 0.2s ease; }
  .modal-enter-from, .modal-leave-to { opacity: 0; }
  </style>