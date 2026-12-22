<script setup>
import { ref, onMounted } from 'vue'
import { Plus, Edit3, Trash2, Tag } from 'lucide-vue-next'
import { useCategoriesStore } from '@/stores/categories'
import { useCategoriesActions } from '@/composables/actions/categories'

definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const categories = useCategoriesStore()
const categoriesActions = useCategoriesActions()

const modalOpen = ref(false)
const editingCategory = ref(null)

onMounted(async () => {
  await categoriesActions.fetchCategories()
})

const openCreate = () => {
  editingCategory.value = null
  modalOpen.value = true
}

const openEdit = (cat) => {
  editingCategory.value = cat
  modalOpen.value = true
}

const handleSaved = async ({ editing, payload }) => {
  if (editing && editingCategory.value) {
    await categoriesActions.update(editingCategory.value.slug, payload)
  } else {
    await categoriesActions.create(payload)
  }
  modalOpen.value = false
  await categoriesActions.fetchCategories({ force: true })
}

const handleDelete = async (cat) => {
  if (!confirm(`Delete category "${cat.name}"?`)) return
  await categoriesActions.remove(cat.slug)
  await categoriesActions.fetchCategories({ force: true })
}
</script>

<template>
  <div class="px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
    <div class="mx-auto max-w-[1400px]">

      <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-[28px] font-bold tracking-[-0.02em] text-[#0F172A]">
            Categories
          </h1>
          <p class="mt-1 text-[14px] text-[#64748B]">
            {{ categories.count }} {{ categories.count === 1 ? 'category' : 'categories' }}
          </p>
        </div>

        <button
          type="button"
          @click="openCreate"
          class="inline-flex h-10 w-fit items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8]"
        >
          <Plus class="h-4 w-4" />
          Add category
        </button>
      </div>

      <div
        v-if="categories.isEmpty && !categories.loading"
        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-16 text-center"
      >
        <Tag class="h-10 w-10 text-[#94A3B8]" />
        <p class="mt-3 text-[14px] font-medium text-[#0F172A]">
          No categories yet
        </p>
      </div>

      <div v-else class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="cat in categories.categories"
          :key="cat.slug"
          class="group rounded-2xl border border-[#E5E7EB] bg-white p-5 transition hover:border-[#CBD5E1]"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                <Tag class="h-4 w-4" />
              </div>
              <div class="min-w-0">
                <p class="text-[14px] font-semibold text-[#0F172A]">
                  {{ cat.name }}
                </p>
                <p class="text-[12px] text-[#94A3B8]">
                  {{ cat.slug }}
                </p>
              </div>
            </div>

            <div class="flex items-center gap-1">
              <button
                @click="openEdit(cat)"
                class="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F3F4F6] hover:text-[#2563EB]"
                aria-label="Edit"
              >
                <Edit3 class="h-4 w-4" />
              </button>
              <button
                @click="handleDelete(cat)"
                class="rounded-lg p-1.5 text-[#64748B] hover:bg-[#EF4444]/10 hover:text-[#EF4444]"
                aria-label="Delete"
              >
                <Trash2 class="h-4 w-4" />
              </button>
            </div>
          </div>

          <p v-if="cat.tagline" class="mt-3 text-[13px] leading-relaxed text-[#475569]">
            {{ cat.tagline }}
          </p>

          <div class="mt-3 flex items-center justify-between border-t border-[#F3F4F6] pt-3">
            <span class="text-[12px] text-[#94A3B8]">
              {{ cat.count || 0 }} {{ cat.count === 1 ? 'product' : 'products' }}
            </span>
          </div>
        </div>
      </div>

      <CategoryFormModal
        v-model="modalOpen"
        :category="editingCategory"
        @saved="handleSaved"
      />
    </div>
  </div>
</template>