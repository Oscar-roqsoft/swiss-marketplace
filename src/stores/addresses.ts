// stores/addresses.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Address {
  id: string
  label: 'Home' | 'Work' | 'Other'
  firstName: string
  lastName: string
  address: string
  city: string
  state: string
  postalCode: string
  country: string
  phone?: string
  isDefault: boolean
}

export const useAddressesStore = defineStore('addresses', () => {
  const addresses = ref<Address[]>([])
  const loading = ref(false)
  const fetchedAt = ref(0)

  const count = computed(() => addresses.value.length)
  const isEmpty = computed(() => addresses.value.length === 0)
  const defaultAddress = computed(
    () => addresses.value.find((a) => a.isDefault) || addresses.value[0] || null
  )

  const setList = (list: Address[]) => {
    addresses.value = list
    fetchedAt.value = Date.now()
  }
  const setLoading = (v: boolean) => { loading.value = v }

  return {
    addresses, loading,
    count, isEmpty, defaultAddress,
    setList, setLoading,fetchedAt
  }
})