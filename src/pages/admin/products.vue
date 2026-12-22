<script setup>
import { ref, computed, onMounted } from 'vue'
import {
  Plus, Search, Edit3, Trash2, Package, X,
} from 'lucide-vue-next'
import { useProductsStore } from '@/stores/products'
import { useProductsActions } from '@/composables/actions/products'
import { useCategoriesStore } from '@/stores/categories'
import { useCategoriesActions } from '@/composables/actions/categories'
import { useCurrency } from '@/composables/utils/useCurrency'

definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const products = useProductsStore()
const productsActions = useProductsActions()
const categories = useCategoriesStore()
const categoriesActions = useCategoriesActions()
const { formatPrice } = useCurrency()

const search = ref('')
const modalOpen = ref(false)
const editingProduct = ref(null)

onMounted(async () => {
  await Promise.all([
    productsActions.fetchProducts({ limit: 100 }),
    categoriesActions.fetchCategories(),
  ])
})

const filtered = computed(() => {
  let list = products.items
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.sku || '').toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q)
    )
  }
  return list
})

const openCreate = () => {
  editingProduct.value = null
  modalOpen.value = true
}

const openEdit = (product) => {
  editingProduct.value = product
  modalOpen.value = true
}

const handleSaved = async ({ editing, payload }) => {
  if (editing && editingProduct.value) {
    await productsActions.updateProduct(editingProduct.value.id, payload)
  } else {
    await productsActions.createProduct(payload)
  }
  modalOpen.value = false
  await productsActions.fetchProducts({ limit: 100 }, { force: true })
}

const handleDelete = async (product) => {
  if (!confirm(`Delete "${product.name}"?`)) return
  await productsActions.deleteProduct(product.id)
  await productsActions.fetchProducts({ limit: 100 }, { force: true })
}
</script>

<template>
  <div class="px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
    <div class="mx-auto max-w-[1400px]">

      <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-[28px] font-bold tracking-[-0.02em] text-[#0F172A]">
            Products
          </h1>
          <p class="mt-1 text-[14px] text-[#64748B]">
            {{ filtered.length }} {{ filtered.length === 1 ? 'product' : 'products' }}
          </p>
        </div>

        <button
          type="button"
          @click="openCreate"
          class="inline-flex h-10 w-fit items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98]"
        >
          <Plus class="h-4 w-4" />
          Add product
        </button>
      </div>

      <div class="relative mb-4">
        <Search class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
        <input
          v-model="search"
          type="search"
          placeholder="Search by name, SKU, or brand…"
          class="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white pl-10 pr-10 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
        />
        <button
          v-if="search"
          @click="search = ''"
          class="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#94A3B8] hover:bg-[#F3F4F6]"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <!-- Loading -->
      <div v-if="products.loading && products.items.length === 0" class="space-y-2">
        <div
          v-for="i in 5"
          :key="i"
          class="animate-pulse rounded-xl border border-[#E5E7EB] bg-white p-4"
        >
          <div class="flex items-center gap-4">
            <div class="h-16 w-16 rounded-lg bg-[#E5E7EB]" />
            <div class="flex-1 space-y-2">
              <div class="h-3 w-1/3 rounded bg-[#E5E7EB]" />
              <div class="h-2.5 w-1/4 rounded bg-[#E5E7EB]" />
            </div>
          </div>
        </div>
      </div>

      <!-- Empty -->
      <div
        v-else-if="filtered.length === 0"
        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-16 text-center"
      >
        <Package class="h-10 w-10 text-[#94A3B8]" />
        <p class="mt-3 text-[14px] font-medium text-[#0F172A]">
          {{ search ? 'No matching products' : 'No products yet' }}
        </p>
      </div>

      <!-- Table -->
      <div v-else class="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
        <table class="w-full">
          <thead class="border-b border-[#E5E7EB] bg-[#F8FAFC]">
            <tr class="text-left text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              <th class="px-4 py-3">Product</th>
              <th class="px-4 py-3">Category</th>
              <th class="px-4 py-3">Price</th>
              <th class="px-4 py-3">Stock</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-[#F3F4F6]">
            <tr
              v-for="product in filtered"
              :key="product.id"
              class="transition hover:bg-[#F8FAFC]"
            >
              <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                  <div class="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F8FAFC]">
                    <img :src="product.image" :alt="product.name" class="h-full w-full object-contain p-1" />
                  </div>
                  <div class="min-w-0">
                    <p class="truncate text-[14px] font-semibold text-[#0F172A]">
                      {{ product.name }}
                    </p>
                    <p class="truncate text-[11px] tabular-nums text-[#94A3B8]">
                      {{ product.sku }}
                    </p>
                  </div>
                </div>
              </td>
              <td class="px-4 py-3 text-[13px] text-[#475569]">
                {{ product.category?.name || '—' }}
              </td>
              <td class="px-4 py-3 text-[14px] font-semibold tabular-nums text-[#0F172A]">
                {{ formatPrice(product.price) }}
              </td>
              <td class="px-4 py-3 text-[13px] tabular-nums text-[#475569]">
                {{ product.stock }}
              </td>
              <td class="px-4 py-3">
                <div class="flex flex-wrap gap-1">
                  <span
                    v-if="product.isNew"
                    class="rounded-md bg-[#2563EB]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#2563EB]"
                  >
                    New
                  </span>
                  <span
                    v-if="product.isBestSeller"
                    class="rounded-md bg-[#F59E0B]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#F59E0B]"
                  >
                    Best
                  </span>
                  <span
                    v-if="product.isDeal"
                    class="rounded-md bg-[#10B981]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#10B981]"
                  >
                    Deal
                  </span>
                </div>
              </td>
              <td class="px-4 py-3">
                <div class="flex justify-end gap-1">
                  <button
                    @click="openEdit(product)"
                    class="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F3F4F6] hover:text-[#2563EB]"
                    aria-label="Edit"
                  >
                    <Edit3 class="h-4 w-4" />
                  </button>
                  <button
                    @click="handleDelete(product)"
                    class="rounded-lg p-1.5 text-[#64748B] hover:bg-[#EF4444]/10 hover:text-[#EF4444]"
                    aria-label="Delete"
                  >
                    <Trash2 class="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ProductFormModal
        v-model="modalOpen"
        :product="editingProduct"
        :categories="categories.categories"
        @saved="handleSaved"
      />
    </div>
  </div>
</template>