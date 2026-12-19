// stores/addresses.ts
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export interface Address {
  id: number
  label: string         // 'Home', 'Work', etc.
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

const STORAGE_KEY = 'emox-addresses'

export const useAddressesStore = defineStore('addresses', () => {

  // ===== State =====
  const addresses = ref<Address[]>([])

  // ===== Getters =====
  const count = computed(() => addresses.value.length)
  const isEmpty = computed(() => addresses.value.length === 0)
  const defaultAddress = computed(() => addresses.value.find(a => a.isDefault) || addresses.value[0] || null)

  // ===== Actions =====
  function add(address: Omit<Address, 'id' | 'isDefault'> & { isDefault?: boolean }) {
    const id = Date.now()
    const isFirst = addresses.value.length === 0

    addresses.value.push({
      ...address,
      id,
      isDefault: address.isDefault || isFirst
    })

    if (address.isDefault) {
      // unset others
      addresses.value
        .filter(a => a.id !== id)
        .forEach(a => (a.isDefault = false))
    }
  }

  function update(id: number, patch: Partial<Address>) {
    const a = addresses.value.find(a => a.id === id)
    if (a) Object.assign(a, patch)
  }

  function remove(id: number) {
    const wasDefault = addresses.value.find(a => a.id === id)?.isDefault
    addresses.value = addresses.value.filter(a => a.id !== id)
    // If removing default, promote first remaining
    if (wasDefault && addresses.value.length > 0) {
      addresses.value[0].isDefault = true
    }
  }

  function setDefault(id: number) {
    addresses.value.forEach(a => (a.isDefault = a.id === id))
  }

  // ===== Persistence =====
  function load() {
    if (typeof window === 'undefined') return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) addresses.value = JSON.parse(raw)
    } catch (e) { /* ignore */ }
  }

  function save() {
    if (typeof window === 'undefined') return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(addresses.value))
    } catch (e) { /* ignore */ }
  }

  watch(addresses, save, { deep: true })
  load()

  return {
    addresses,
    count,
    isEmpty,
    defaultAddress,
    add,
    update,
    remove,
    setDefault
  }
})