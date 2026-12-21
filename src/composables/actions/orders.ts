// composables/actions/orders.ts
import { useOrdersStore } from '@/stores/orders'
import { useNotify } from '@/composables/useNotify'
import { isFresh, CACHE_TTL } from '~/composables/utils/cache'
import {
  createOrder as reqCreate,
  getMyOrders as reqGetMy,
  getOrderById as reqGetById,
  cancelOrder as reqCancel,
  getAllOrders as reqGetAll,
  updateOrderStatus as reqUpdateStatus,
  markOrderPaid as reqMarkPaid,
} from '~/composables/requests/orders'

export const useOrdersActions = () => {
  const orders = useOrdersStore()
  const notify = useNotify()

  const fetchMyOrders = async (
    query: Record<string, any> = {},
    opts: { force?: boolean } = {}
  ) => {
    const hasFilters = Object.keys(query).length > 0

    if (
      !opts.force &&
      !hasFilters &&
      orders.orders.length > 0 &&
      isFresh(orders.fetchedAt, CACHE_TTL.orders)
    ) {
      return { success: true, cached: true }
    }

    orders.setLoading(true)
    const res = await reqGetMy(query)
    if (res.success) {
      const d = res.data || {}
      orders.setOrders(d.orders || [])
      orders.setPagination({
        total: d.total || 0,
        page: d.page || 1,
        pages: d.pages || 1,
      })
    }
    orders.setLoading(false)
    return res
  }

  const fetchOrder = async (id: string, opts: { force?: boolean } = {}) => {
    // If same order cached and fresh → return
    if (
      !opts.force &&
      orders.current?.id === id &&
      isFresh(orders.currentFetchedAt, CACHE_TTL.order)
    ) {
      return { success: true, data: { order: orders.current }, cached: true }
    }

    orders.setLoading(true)
    const res = await reqGetById(id)
    if (res.success) orders.setCurrent(res.data?.order || null)
    else orders.setCurrent(null)
    orders.setLoading(false)
    return res
  }

  const create = async (payload: {
    shippingAddress: any
    email: string
    paymentMethod: string
    couponCode?: string
  }) => {
    orders.setLoading(true)
    const res = await reqCreate(payload)
    orders.setLoading(false)

    if (res.success) {
      notify.success('Order created')
      await fetchMyOrders({}, { force: true })
    } else {
      notify.error(res.message || 'Failed to create order')
    }
    return res
  }

  const cancel = async (id: string) => {
    const res = await reqCancel(id)
    if (res.success) {
      notify.success('Order cancelled — refunded to wallet')
      await fetchMyOrders({}, { force: true })
    } else {
      notify.error(res.message || 'Cancel failed')
    }
    return res
  }

  const fetchAllOrders = async (query = {}) => {
    orders.setLoading(true)
    const res = await reqGetAll(query)
    if (res.success) {
      const d = res.data || {}
      orders.setOrders(d.orders || [])
      orders.setPagination({ total: d.total || 0, page: d.page || 1, pages: d.pages || 1 })
    }
    orders.setLoading(false)
    return res
  }

  const updateStatus = async (id: string, payload: any) => {
    const res = await reqUpdateStatus(id, payload)
    if (res.success) {
      notify.success('Order status updated')
      await fetchAllOrders()
    } else {
      notify.error(res.message || 'Update failed')
    }
    return res
  }

  const markPaid = async (id: string, paymentReference?: string) => {
    const res = await reqMarkPaid(id, paymentReference)
    if (res.success) notify.success('Order marked paid')
    return res
  }

  return {
    fetchMyOrders, fetchOrder, create, cancel,
    fetchAllOrders, updateStatus, markPaid,
  }
}