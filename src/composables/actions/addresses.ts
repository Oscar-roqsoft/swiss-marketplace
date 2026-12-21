// composables/actions/addresses.ts
import { useAddressesStore } from '@/stores/addresses'
import { useNotify } from '@/composables/useNotify'
import { isFresh, CACHE_TTL } from '~/composables/utils/cache'
import {
  getMyAddresses as reqGet,
  createAddress as reqCreate,
  updateAddress as reqUpdate,
  deleteAddress as reqDelete,
  setDefaultAddress as reqSetDefault,
} from '~/composables/requests/addresses'

export const useAddressesActions = () => {
  const addresses = useAddressesStore()
  const notify = useNotify()

  const fetchAddresses = async (opts: { force?: boolean } = {}) => {
    if (
      !opts.force &&
      addresses.addresses.length > 0 &&
      isFresh(addresses.fetchedAt, CACHE_TTL.addresses)
    ) {
      return { success: true, cached: true }
    }

    addresses.setLoading(true)
    const res = await reqGet()
    if (res.success) addresses.setList(res.data?.addresses || [])
    addresses.setLoading(false)
    return res
  }

  const add = async (payload: any) => {
    const res = await reqCreate(payload)
    if (res.success) {
      notify.success('Address added')
      await fetchAddresses({ force: true })
    } else {
      notify.error(res.message || 'Could not add address')
    }
    return res
  }

  const update = async (id: string, payload: any) => {
    const res = await reqUpdate(id, payload)
    if (res.success) {
      notify.success('Address updated')
      await fetchAddresses({ force: true })
    } else {
      notify.error(res.message || 'Update failed')
    }
    return res
  }

  const remove = async (id: string) => {
    const res = await reqDelete(id)
    if (res.success) {
      notify.success('Address removed')
      await fetchAddresses({ force: true })
    } else {
      notify.error(res.message || 'Delete failed')
    }
    return res
  }

  const setDefault = async (id: string) => {
    const res = await reqSetDefault(id)
    if (res.success) {
      notify.success('Default address set')
      await fetchAddresses({ force: true })
    }
    return res
  }

  return { fetchAddresses, add, update, remove, setDefault }
}