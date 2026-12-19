<script setup>
import { ref, reactive } from 'vue'
import {
  MapPin, Plus, Edit3, Trash2, Check, Star, X,
  Home, Briefcase, Building2
} from 'lucide-vue-next'
import { useAddressesStore } from '@/stores/addresses'

definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

const addresses = useAddressesStore()

// ===== Modal state =====
const modalOpen = ref(false)
const editingId = ref(null)

const form = reactive({
  label: 'Home',
  firstName: '',
  lastName: '',
  address: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'Nigeria',
  phone: '',
  isDefault: false
})

const errors = reactive({
  firstName: '', lastName: '', address: '', city: '', state: '', postalCode: ''
})

const labels = [
  { value: 'Home',     icon: Home },
  { value: 'Work',     icon: Briefcase },
  { value: 'Other',    icon: Building2 }
]

const resetForm = () => {
  form.label = 'Home'
  form.firstName = ''
  form.lastName = ''
  form.address = ''
  form.city = ''
  form.state = ''
  form.postalCode = ''
  form.country = 'Nigeria'
  form.phone = ''
  form.isDefault = false
  Object.keys(errors).forEach(k => errors[k] = '')
  editingId.value = null
}

const openNew = () => {
  resetForm()
  form.isDefault = addresses.isEmpty
  modalOpen.value = true
}

const openEdit = (addr) => {
  editingId.value = addr.id
  Object.assign(form, {
    label: addr.label,
    firstName: addr.firstName,
    lastName: addr.lastName,
    address: addr.address,
    city: addr.city,
    state: addr.state,
    postalCode: addr.postalCode,
    country: addr.country,
    phone: addr.phone || '',
    isDefault: addr.isDefault
  })
  modalOpen.value = true
}

const validate = () => {
  Object.keys(errors).forEach(k => errors[k] = '')
  if (!form.firstName.trim()) errors.firstName = 'Required'
  if (!form.lastName.trim())  errors.lastName  = 'Required'
  if (!form.address.trim())   errors.address   = 'Required'
  if (!form.city.trim())      errors.city      = 'Required'
  if (!form.state.trim())     errors.state     = 'Required'
  if (!form.postalCode.trim()) errors.postalCode = 'Required'
  return Object.values(errors).every(e => !e)
}

const save = () => {
  if (!validate()) return

  const data = { ...form }
  if (editingId.value !== null) {
    addresses.update(editingId.value, data)
    if (data.isDefault) addresses.setDefault(editingId.value)
  } else {
    addresses.add(data)
  }

  modalOpen.value = false
  resetForm()
}

const deleteAddress = (addr) => {
  if (confirm(`Remove address "${addr.label}"?`)) {
    addresses.remove(addr.id)
  }
}

const makeDefault = (addr) => {
  addresses.setDefault(addr.id)
}
</script>

<template>
  <div class="space-y-6">

    <!-- Header -->
    <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-[24px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
          Address book
        </h1>
        <p class="mt-1 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
          Manage your delivery addresses
        </p>
      </div>

      <button
        type="button"
        @click="openNew"
        class="inline-flex h-10 w-fit items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
      >
        <Plus class="h-4 w-4" />
        Add address
      </button>
    </div>

    <!-- Empty -->
    <div
      v-if="addresses.isEmpty"
      class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-16 text-center dark:border-[#2E3548] dark:bg-[#121621]"
    >
      <div class="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F3F4F6] dark:bg-[#1B202E]">
        <MapPin class="h-7 w-7 text-[#94A3B8] dark:text-[#64748B]" />
      </div>
      <p class="text-[15px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
        No addresses yet
      </p>
      <p class="mt-1 max-w-sm text-[13px] text-[#64748B] dark:text-[#94A3B8]">
        Add your first delivery address to speed up checkout
      </p>
      <button
        type="button"
        @click="openNew"
        class="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
      >
        <Plus class="h-4 w-4" />
        Add address
      </button>
    </div>

    <!-- Address grid -->
    <div v-else class="grid gap-4 sm:grid-cols-2">

      <div
        v-for="addr in addresses.addresses"
        :key="addr.id"
        class="group relative rounded-2xl border bg-white p-5 transition dark:bg-[#121621]"
        :class="addr.isDefault
          ? 'border-[#2563EB] dark:border-[#3B82F6]'
          : 'border-[#E5E7EB] hover:border-[#CBD5E1] dark:border-[#2E3548] dark:hover:border-[#475569]'"
      >

        <!-- Default badge -->
        <div
          v-if="addr.isDefault"
          class="absolute -top-2.5 left-4 rounded-full bg-[#2563EB] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white dark:bg-[#3B82F6]"
        >
          Default
        </div>

        <!-- Header -->
        <div class="mb-3 flex items-start justify-between">
          <div class="flex items-center gap-2">
            <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
              <Home v-if="addr.label === 'Home'" class="h-4 w-4" />
              <Briefcase v-else-if="addr.label === 'Work'" class="h-4 w-4" />
              <Building2 v-else class="h-4 w-4" />
            </div>
            <p class="text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              {{ addr.label }}
            </p>
          </div>

          <!-- Actions -->
          <div class="flex items-center gap-1">
            <button
              v-if="!addr.isDefault"
              type="button"
              @click="makeDefault(addr)"
              aria-label="Set as default"
              title="Set as default"
              class="rounded-lg p-1.5 text-[#94A3B8] transition hover:bg-[#F3F4F6] hover:text-[#FBBF24] dark:text-[#64748B] dark:hover:bg-[#1B202E] dark:hover:text-[#FBBF24]"
            >
              <Star class="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              @click="openEdit(addr)"
              aria-label="Edit"
              class="rounded-lg p-1.5 text-[#94A3B8] transition hover:bg-[#F3F4F6] hover:text-[#0F172A] dark:text-[#64748B] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
            >
              <Edit3 class="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              @click="deleteAddress(addr)"
              aria-label="Delete"
              class="rounded-lg p-1.5 text-[#94A3B8] transition hover:bg-[#EF4444]/10 hover:text-[#EF4444] dark:text-[#64748B] dark:hover:bg-[#F87171]/10 dark:hover:text-[#F87171]"
            >
              <Trash2 class="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <!-- Address details -->
        <div class="space-y-0.5 text-[13px] text-[#475569] dark:text-[#94A3B8]">
          <p class="font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
            {{ addr.firstName }} {{ addr.lastName }}
          </p>
          <p>{{ addr.address }}</p>
          <p>{{ addr.city }}, {{ addr.state }} {{ addr.postalCode }}</p>
          <p>{{ addr.country }}</p>
          <p v-if="addr.phone" class="pt-1">{{ addr.phone }}</p>
        </div>
      </div>
    </div>

    <!-- ===== Modal ===== -->
    <Transition name="modal">
      <div
        v-if="modalOpen"
        class="fixed inset-0 z-[100] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
      >
        <Transition name="backdrop" appear>
          <div
            v-if="modalOpen"
            class="absolute inset-0 bg-black/50 backdrop-blur-sm dark:bg-black/70"
            @click="modalOpen = false"
          />
        </Transition>

        <Transition name="panel" appear>
          <div
            v-if="modalOpen"
            class="relative max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-[#121621]"
          >
            <!-- Header -->
            <div class="sticky top-0 z-10 flex items-center justify-between border-b border-[#E5E7EB] bg-white p-5 dark:border-[#2E3548] dark:bg-[#121621]">
              <h2 class="text-[17px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#EDF1F7]">
                {{ editingId ? 'Edit address' : 'Add address' }}
              </h2>
              <button
                type="button"
                @click="modalOpen = false"
                aria-label="Close"
                class="rounded-lg p-2 text-[#475569] transition hover:bg-[#F3F4F6] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#1B202E] dark:hover:text-[#EDF1F7]"
              >
                <X class="h-5 w-5" />
              </button>
            </div>

            <!-- Form -->
            <form @submit.prevent="save" class="space-y-4 p-5">

              <!-- Label chips -->
              <div>
                <label class="mb-2 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  Label
                </label>
                <div class="flex gap-2">
                  <button
                    v-for="l in labels"
                    :key="l.value"
                    type="button"
                    @click="form.label = l.value"
                    class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-[13px] font-medium transition"
                    :class="form.label === l.value
                      ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#2563EB] dark:border-[#3B82F6] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]'
                      : 'border-[#E5E7EB] bg-white text-[#475569] hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#94A3B8]'"
                  >
                    <component :is="l.icon" class="h-3.5 w-3.5" />
                    {{ l.value }}
                  </button>
                </div>
              </div>

              <!-- Name row -->
              <div class="grid gap-3 sm:grid-cols-2">
                <div>
                  <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    First name
                  </label>
                  <input
                    v-model="form.firstName"
                    type="text"
                    :class="[
                      'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]',
                      errors.firstName
                        ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                        : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                    ]"
                  />
                  <p v-if="errors.firstName" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                    {{ errors.firstName }}
                  </p>
                </div>

                <div>
                  <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    Last name
                  </label>
                  <input
                    v-model="form.lastName"
                    type="text"
                    :class="[
                      'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]',
                      errors.lastName
                        ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                        : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                    ]"
                  />
                  <p v-if="errors.lastName" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                    {{ errors.lastName }}
                  </p>
                </div>
              </div>

              <!-- Address -->
              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  Street address
                </label>
                <input
                  v-model="form.address"
                  type="text"
                  placeholder="123 Main Street, Apt 4B"
                  :class="[
                    'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B]',
                    errors.address
                      ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                      : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                  ]"
                />
                <p v-if="errors.address" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                  {{ errors.address }}
                </p>
              </div>

              <!-- City / State / Postal -->
              <div class="grid gap-3 sm:grid-cols-3">
                <div>
                  <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    City
                  </label>
                  <input
                    v-model="form.city"
                    type="text"
                    :class="[
                      'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]',
                      errors.city
                        ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                        : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                    ]"
                  />
                  <p v-if="errors.city" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                    {{ errors.city }}
                  </p>
                </div>

                <div>
                  <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    State
                  </label>
                  <input
                    v-model="form.state"
                    type="text"
                    :class="[
                      'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]',
                      errors.state
                        ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                        : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                    ]"
                  />
                  <p v-if="errors.state" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                    {{ errors.state }}
                  </p>
                </div>

                <div>
                  <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                    Postal code
                  </label>
                  <input
                    v-model="form.postalCode"
                    type="text"
                    :class="[
                      'h-11 w-full rounded-lg border bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition focus:ring-4 dark:bg-[#1B202E] dark:text-[#EDF1F7]',
                      errors.postalCode
                        ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/10 dark:border-[#F87171]'
                        : 'border-[#E5E7EB] focus:border-[#2563EB] focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15'
                    ]"
                  />
                  <p v-if="errors.postalCode" class="mt-1 text-[12px] text-[#EF4444] dark:text-[#F87171]">
                    {{ errors.postalCode }}
                  </p>
                </div>
              </div>

              <!-- Phone -->
              <div>
                <label class="mb-1.5 block text-[12px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
                  Phone (optional)
                </label>
                <input
                  v-model="form.phone"
                  type="tel"
                  placeholder="+234 800 000 0000"
                  class="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-[14px] text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10 dark:border-[#2E3548] dark:bg-[#1B202E] dark:text-[#EDF1F7] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/15"
                />
              </div>

              <!-- Default toggle -->
              <label class="flex cursor-pointer items-center gap-2.5 rounded-lg border border-[#E5E7EB] p-3 text-[13px] dark:border-[#2E3548]">
                <input
                  type="checkbox"
                  v-model="form.isDefault"
                  class="h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#475569] dark:bg-[#1B202E]"
                />
                <span class="font-medium text-[#0F172A] dark:text-[#EDF1F7]">
                  Set as default address
                </span>
              </label>

              <!-- Footer -->
              <div class="flex justify-end gap-2 border-t border-[#F3F4F6] pt-5 dark:border-[#1B202E]">
                <button
                  type="button"
                  @click="modalOpen = false"
                  class="inline-flex h-10 items-center rounded-lg border border-[#E5E7EB] bg-white px-5 text-[13px] font-semibold text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  class="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
                >
                  <Check class="h-4 w-4" />
                  {{ editingId ? 'Save changes' : 'Add address' }}
                </button>
              </div>
            </form>
          </div>
        </Transition>
      </div>
    </Transition>
  </div>
</template>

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