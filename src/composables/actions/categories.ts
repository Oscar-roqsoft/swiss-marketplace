// composables/actions/categories.ts
import { useCategoriesStore } from '@/stores/categories'
import { useNotify } from '@/composables/useNotify'
import { isFresh, CACHE_TTL } from '~/composables/utils/cache'
import {
  getAllCategories as reqGetAll,
  getCategoryBySlug as reqGetBySlug,
  createCategory as reqCreate,
  updateCategory as reqUpdate,
  deleteCategory as reqDelete,
} from '~/composables/requests/categories'

export const useCategoriesActions = () => {
  const categories = useCategoriesStore()
  const notify = useNotify()

  const fetchCategories = async (opts: { force?: boolean } = {}) => {
    if (
      !opts.force &&
      categories.categories.length > 0 &&
      isFresh(categories.fetchedAt, CACHE_TTL.categories)
    ) {
      return { success: true, data: { categories: categories.categories }, cached: true }
    }

    categories.setLoading(true)
    const res = await reqGetAll()
    if (res.success) {
      categories.setCategories(res.data?.categories || [])
    }
    categories.setLoading(false)
    return res
  }

  const fetchCategory = async (slug: string) => {
    const res = await reqGetBySlug(slug)
    return res
  }

  const create = async (payload: any) => {
    const res = await reqCreate(payload)
    if (res.success) {
      notify.success('Category created')
      categories.invalidate()
    } else {
      notify.error(res.message || 'Create failed')
    }
    return res
  }

  const update = async (slug: string, payload: any) => {
    const res = await reqUpdate(slug, payload)
    if (res.success) {
      notify.success('Category updated')
      categories.invalidate()
    } else {
      notify.error(res.message || 'Update failed')
    }
    return res
  }

  const remove = async (slug: string) => {
    const res = await reqDelete(slug)
    if (res.success) {
      notify.success('Category deleted')
      categories.invalidate()
    } else {
      notify.error(res.message || 'Delete failed')
    }
    return res
  }

  return { fetchCategories, fetchCategory, create, update, remove }
}