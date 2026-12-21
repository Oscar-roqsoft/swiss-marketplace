// composables/actions/reviews.ts
import {
    getProductReviews as reqGetForProduct,
    createReview as reqCreate,
    updateReview as reqUpdate,
    deleteReview as reqDelete,
    markHelpful as reqHelpful,
    getMyReviews as reqGetMy,
    hideReview as reqHide,
  } from '~/composables/requests/reviews'
  import { useReviewsStore } from '@/stores/reviews'
  
  export const useReviewsActions = () => {
    const reviews = useReviewsStore()
    const notify = useNotify()
  
    const fetchForProduct = async (productId: string, sort = 'recent') => {
      reviews.setLoading(true)
      const res = await reqGetForProduct(productId, { sort })
      if (res.success) {
        const d = res.data || {}
        reviews.setFromAPI({
          reviews: d.reviews || [],
          total: d.total || 0,
          distribution: d.distribution || { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
        })
      }
      reviews.setLoading(false)
      return res
    }
  
    const create = async (
      productId: string,
      payload: { rating: number; title: string; body: string }
    ) => {
      const res = await reqCreate(productId, payload)
      if (res.success) {
        notify.success('Review submitted')
        await fetchForProduct(productId)
      } else {
        notify.error(res.message || 'Could not submit review')
      }
      return res
    }
  
    const update = async (id: string, productId: string, payload: any) => {
      const res = await reqUpdate(id, payload)
      if (res.success) {
        notify.success('Review updated')
        await fetchForProduct(productId)
      } else {
        notify.error(res.message || 'Update failed')
      }
      return res
    }
  
    const remove = async (id: string, productId: string) => {
      const res = await reqDelete(id)
      if (res.success) {
        notify.success('Review deleted')
        await fetchForProduct(productId)
      } else {
        notify.error(res.message || 'Delete failed')
      }
      return res
    }
  
    const markHelpful = async (id: string) => {
      const res = await reqHelpful(id)
      if (res.success) reviews.bumpHelpful(id, res.data?.helpful || 0)
      return res
    }
  
    const fetchMyReviews = async () => {
      const res = await reqGetMy()
      if (res.success) reviews.setMyReviews(res.data?.reviews || [])
      return res
    }
  
    const hide = async (id: string, isHidden = true) => {
      const res = await reqHide(id, isHidden)
      if (res.success) {
        notify.success(isHidden ? 'Review hidden' : 'Review restored')
        await fetchMyReviews()
      }
      return res
    }
  
    return { fetchForProduct, create, update, remove, markHelpful, fetchMyReviews, hide }
  }