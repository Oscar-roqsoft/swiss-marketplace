// stores/orders.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Order {
  id: string
  orderNumber: string
  date: string
  status: 'processing' | 'shipped' | 'out-for-delivery' | 'delivered' | 'cancelled'
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded'
  paymentMethod: string
  items: Array<{
    id: string; name: string; price: number; quantity: number;
    image: string; color?: string; size?: string;
  }>
  subtotal: number
  shipping: number
  tax: number
  discount: number
  total: number
  address: any
  email: string
  trackingNumber?: string
  paidAt?: string
  statusHistory?: Array<{ status: string; at: string; note?: string }>
}

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref<Order[]>([])
  const current = ref<Order | null>(null)
  const loading = ref(false)
  const pagination = ref({ total: 0, page: 1, pages: 1 })
  const fetchedAt = ref(0)
  const currentFetchedAt = ref(0)

  const count = computed(() => orders.value.length)
  const isEmpty = computed(() => orders.value.length === 0)

  const inTransit = computed(() =>
    orders.value.filter((o) => ['shipped', 'out-for-delivery'].includes(o.status))
  )
  const delivered = computed(() => orders.value.filter((o) => o.status === 'delivered'))



const setOrders = (list: Order[]) => {
  orders.value = list
  fetchedAt.value = Date.now()
}

const setCurrent = (o: Order | null) => {
  current.value = o
  currentFetchedAt.value = Date.now()
}
  const setLoading = (v: boolean) => { loading.value = v }
  const setPagination = (p: typeof pagination.value) => { pagination.value = p }

  const getById = (id: string) =>
    orders.value.find((o) => o.id === id || o.orderNumber === id)

  return {
    orders, current, loading, pagination,
    count, isEmpty, inTransit, delivered,
    setOrders, setCurrent, setLoading, setPagination,
    getById, fetchedAt, currentFetchedAt,
  }
})