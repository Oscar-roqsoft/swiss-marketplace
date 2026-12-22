<script setup>
import { ref, computed, onMounted } from 'vue'
import { Search, X, Users } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'
import { useNotify } from '@/composables/useNotify'
import { baseURL } from '@/composables/utils/api'


definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const auth = useAuthStore()
const notify = useNotify()

const search = ref('')
const users = ref([])
const loading = ref(false)

const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const fetchUsers = async () => {
  loading.value = true
  try {
    const res = await $fetch(
      `${baseURL}/auth/users`,
      {
        headers: { Authorization: `Bearer ${auth.token}` },
      }
    )
    users.value = res.data?.users || []
  } catch (e) {
    notify.error(e?.data?.message || 'Failed to load users')
  } finally {
    loading.value = false
  }
}

onMounted(fetchUsers)

const filtered = computed(() => {
  let list = users.value
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    list = list.filter(
      (u) =>
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q)
    )
  }
  return list
})

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
</script>

<template>
  <div class="px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
    <div class="mx-auto max-w-[1400px]">

      <div class="mb-6">
        <h1 class="text-[28px] font-bold tracking-[-0.02em] text-[#0F172A]">
          Users
        </h1>
        <p class="mt-1 text-[14px] text-[#64748B]">
          {{ filtered.length }} {{ filtered.length === 1 ? 'user' : 'users' }}
        </p>
      </div>

      <div class="relative mb-4">
        <Search class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
        <input
          v-model="search"
          type="search"
          placeholder="Search by name or email…"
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

      <div v-if="loading" class="space-y-2">
        <div
          v-for="i in 5"
          :key="i"
          class="animate-pulse rounded-xl border border-[#E5E7EB] bg-white p-4"
        >
          <div class="flex items-center gap-4">
            <div class="h-10 w-10 rounded-full bg-[#E5E7EB]" />
            <div class="flex-1 space-y-2">
              <div class="h-3 w-1/4 rounded bg-[#E5E7EB]" />
              <div class="h-2.5 w-1/3 rounded bg-[#E5E7EB]" />
            </div>
          </div>
        </div>
      </div>

      <div
        v-else-if="filtered.length === 0"
        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-16 text-center"
      >
        <Users class="h-10 w-10 text-[#94A3B8]" />
        <p class="mt-3 text-[14px] font-medium text-[#0F172A]">
          {{ search ? 'No matching users' : 'No users yet' }}
        </p>
      </div>

      <div v-else class="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
        <table class="w-full">
          <thead class="border-b border-[#E5E7EB] bg-[#F8FAFC]">
            <tr class="text-left text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              <th class="px-4 py-3">User</th>
              <th class="px-4 py-3">Email</th>
              <th class="px-4 py-3">Role</th>
              <th class="px-4 py-3">Verified</th>
              <th class="px-4 py-3">Joined</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-[#F3F4F6]">
            <tr
              v-for="user in filtered"
              :key="user._id || user.id"
              class="transition hover:bg-[#F8FAFC]"
            >
              <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                  <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-[12px] font-bold text-white">
                    {{ (user.name || 'U').charAt(0).toUpperCase() }}
                  </div>
                  <p class="text-[14px] font-semibold text-[#0F172A]">
                    {{ user.name }}
                  </p>
                </div>
              </td>
              <td class="px-4 py-3 text-[13px] text-[#475569]">
                {{ user.email }}
              </td>
              <td class="px-4 py-3">
                <span
                  class="rounded-md px-2 py-0.5 text-[11px] font-semibold capitalize"
                  :class="user.role === 'admin'
                    ? 'bg-[#FEF3C7] text-[#B45309]'
                    : 'bg-[#F3F4F6] text-[#475569]'"
                >
                  {{ user.role }}
                </span>
              </td>
              <td class="px-4 py-3">
                <span
                  class="rounded-md px-2 py-0.5 text-[11px] font-semibold"
                  :class="user.isVerified
                    ? 'bg-[#10B981]/10 text-[#10B981]'
                    : 'bg-[#F59E0B]/10 text-[#F59E0B]'"
                >
                  {{ user.isVerified ? 'Verified' : 'Pending' }}
                </span>
              </td>
              <td class="px-4 py-3 text-[13px] text-[#475569]">
                {{ formatDate(user.createdAt) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>