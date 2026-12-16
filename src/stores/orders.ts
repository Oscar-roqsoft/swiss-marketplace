// stores/orders.ts
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export interface OrderItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  color?: string
  size?: string | null
}

export interface OrderAddress {
  firstName: string
  lastName: string
  address: string
  city: string
  state: string
  postalCode: string
  country: string
  phone?: string
}

export type OrderStatus = 'processing' | 'shipped' | 'out-for-delivery' | 'delivered' | 'cancelled'

export interface Order {
  id: string
  date: string          // ISO
  status: OrderStatus
  items: OrderItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  address: OrderAddress
  paymentMethod: string
  trackingNumber?: string
}

const STORAGE_KEY = 'emox-orders'

export const useOrdersStore = defineStore('orders', () => {

  // ===== State =====
  const orders = ref<Order[]>([])

  // ===== Getters =====
  const count = computed(() => orders.value.length)
  const isEmpty = computed(() => orders.value.length === 0)

  const getById = (id: string) => orders.value.find(o => o.id === id)

  // ===== Demo seed (remove in production) =====
  function seedIfEmpty() {
    if (orders.value.length > 0) return
    orders.value = [
      {
        id: 'EMX-482917',
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
        status: 'shipped',
        items: [
          { id: 1, name: 'Wireless Bluetooth Earbuds', price: 42500, quantity: 1, image: '/images/products/earbuds.jpg', color: 'black' },
          { id: 2, name: 'Smart Watch Series 8', price: 65000, quantity: 1, image: '/images/products/watch.jpg', color: 'blue' }
        ],
        subtotal: 107500,
        shipping: 0,
        tax: 8063,
        total: 115563,
        address: {
          firstName: 'Jane', lastName: 'Doe', address: '123 Main Street',
          city: 'Lagos', state: 'Lagos', postalCode: '100001',
          country: 'Nigeria', phone: '+234 800 000 0000'
        },
        paymentMethod: 'Credit / Debit card',
        trackingNumber: 'TRK-9876543210'
      },
      {
        id: 'EMX-321456',
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString(),
        status: 'delivered',
        items: [
          { id: 4, name: 'Premium Running Shoes', price: 48000, quantity: 1, image: '/images/products/shoes.jpg', size: '42' }
        ],
        subtotal: 48000,
        shipping: 2500,
        tax: 3600,
        total: 54100,
        address: {
          firstName: 'Jane', lastName: 'Doe', address: '123 Main Street',
          city: 'Lagos', state: 'Lagos', postalCode: '100001',
          country: 'Nigeria'
        },
        paymentMethod: 'PayPal',
        trackingNumber: 'TRK-1122334455'
      },
      {
        id: 'EMX-198765',
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
        status: 'delivered',
        items: [
          { id: 3, name: 'Laptop Backpack', price: 35000, quantity: 2, image: '/images/products/backpack.jpg' }
        ],
        subtotal: 70000,
        shipping: 0,
        tax: 5250,
        total: 75250,
        address: {
          firstName: 'Jane', lastName: 'Doe', address: '123 Main Street',
          city: 'Lagos', state: 'Lagos', postalCode: '100001',
          country: 'Nigeria'
        },
        paymentMethod: 'Credit / Debit Card'
      }
    ]
  }

  // ===== Actions =====
  function add(order: Order) {
    orders.value.unshift(order)
  }

  function updateStatus(id: string, status: OrderStatus) {
    const o = getById(id)
    if (o) o.status = status
  }

  // ===== Persistence =====
  function load() {
    if (typeof window === 'undefined') return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) orders.value = JSON.parse(raw)
      else seedIfEmpty()
    } catch (e) {
      console.warn('Failed to load orders', e)
    }
  }

  function save() {
    if (typeof window === 'undefined') return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders.value))
    } catch (e) {
      console.warn('Failed to save orders', e)
    }
  }

  watch(orders, save, { deep: true })
  load()

  return {
    orders,
    count,
    isEmpty,
    getById,
    add,
    updateStatus
  }
})