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
  
        <div class="relative w-full max-w-[520px] rounded-2xl bg-white shadow-2xl">
          <div class="flex items-center justify-between border-b border-[#E5E7EB] p-5">
            <h2 class="text-[17px] font-bold text-[#0F172A]">
              {{ editing ? 'Edit category' : 'Create category' }}
            </h2>
            <button
              @click="close"
              aria-label="Close"
              class="rounded-lg p-2 text-[#475569] hover:bg-[#F3F4F6]"
            >
              <X class="h-5 w-5" />
            </button>
          </div>
  
          <form @submit.prevent="submit" class="space-y-4 p-5">
            <div>
              <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A]">
                Name *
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
                Slug *
              </label>
              <input
                v-model="form.slug"
                type="text"
                placeholder="electronics"
                :class="[
                  'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4',
                  errors.slug
                    ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10'
                    : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10',
                ]"
              />
              <p v-if="errors.slug" class="mt-1 text-[12px] text-[#EF4444]">
                {{ errors.slug }}
              </p>
            </div>
  
            <div>
              <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A]">
                Tagline
              </label>
              <input
                v-model="form.tagline"
                type="text"
                placeholder="Short description"
                class="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
              />
            </div>
  
            <div>
              <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A]">
                Icon name
              </label>
              <input
                v-model="form.icon"
                type="text"
                placeholder="laptop, shirt, house…"
                class="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
              />
            </div>
  
            <div>
              <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A]">
                Image URL
              </label>
              <input
                v-model="form.image"
                type="url"
                placeholder="https://..."
                class="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
              />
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
                class="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] disabled:opacity-70"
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
    category:   { type: Object, default: null },
  })
  
  const emit = defineEmits(['update:modelValue', 'saved'])
  
  const saving = ref(false)
  const editing = ref(false)
  
  const form = reactive({
    name: '',
    slug: '',
    tagline: '',
    icon: '',
    image: '',
  })
  
  const errors = reactive({ name: '', slug: '' })
  
  watch(
    () => props.modelValue,
    (open) => {
      if (!open) return
  
      if (props.category) {
        editing.value = true
        Object.assign(form, {
          name: props.category.name || '',
          slug: props.category.slug || '',
          tagline: props.category.tagline || '',
          icon: props.category.icon || '',
          image: props.category.image || '',
        })
      } else {
        editing.value = false
        Object.assign(form, { name: '', slug: '', tagline: '', icon: '', image: '' })
      }
  
      errors.name = ''
      errors.slug = ''
    }
  )
  
  const close = () => emit('update:modelValue', false)
  
  const validate = () => {
    errors.name = ''
    errors.slug = ''
    if (!form.name.trim()) errors.name = 'Name is required'
    if (!form.slug.trim()) errors.slug = 'Slug is required'
    return !errors.name && !errors.slug
  }
  
  const submit = async () => {
    if (!validate()) return
    saving.value = true
    try {
      emit('saved', { editing: editing.value, payload: { ...form } })
    } finally {
      saving.value = false
    }
  }
  </script>
  
  <style scoped>
  .modal-enter-active, .modal-leave-active { transition: opacity 0.2s ease; }
  .modal-enter-from, .modal-leave-to { opacity: 0; }
  </style>