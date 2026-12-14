import axiosClient from './axiosClient'

export const productApi = {
  getCategories: () => axiosClient.get('/categories'),
  getBrands: () => axiosClient.get('/brands'),
  getProducts: (params) => axiosClient.get('/products', { params }),
  getProductBySlug: (slug) => axiosClient.get(`/products/${slug}`),
  getProductReviews: (productId, params) =>
    axiosClient.get(`/products/${productId}/reviews`, { params }),
  createReview: (productId, payload) =>
    axiosClient.post(`/products/${productId}/reviews`, payload),
}
