import axiosClient from './axiosClient'

export const adminApi = {
  getDashboard: (params) => axiosClient.get('/admin/dashboard', { params }),

  // Categories
  getCategories: (params) => axiosClient.get('/admin/categories', { params }),
  createCategory: (payload) => axiosClient.post('/admin/categories', payload),
  updateCategory: (id, payload) => axiosClient.put(`/admin/categories/${id}`, payload),
  deleteCategory: (id) => axiosClient.delete(`/admin/categories/${id}`),

  // Brands
  getBrands: (params) => axiosClient.get('/admin/brands', { params }),
  createBrand: (payload) => axiosClient.post('/admin/brands', payload),
  updateBrand: (id, payload) => axiosClient.put(`/admin/brands/${id}`, payload),
  deleteBrand: (id) => axiosClient.delete(`/admin/brands/${id}`),

  // Products
  getProducts: (params) => axiosClient.get('/admin/products', { params }),
  createProduct: (payload) => axiosClient.post('/admin/products', payload),
  updateProduct: (id, payload) => axiosClient.put(`/admin/products/${id}`, payload),
  deleteProduct: (id) => axiosClient.delete(`/admin/products/${id}`),
  uploadProductImages: (productId, formData) =>
    axiosClient.post(`/admin/products/${productId}/images`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  deleteProductImage: (productId, imageId) =>
    axiosClient.delete(`/admin/products/${productId}/images/${imageId}`),
  createVariant: (productId, payload) =>
    axiosClient.post(`/admin/products/${productId}/variants`, payload),
  updateVariant: (productId, variantId, payload) =>
    axiosClient.put(`/admin/products/${productId}/variants/${variantId}`, payload),
  deleteVariant: (productId, variantId) =>
    axiosClient.delete(`/admin/products/${productId}/variants/${variantId}`),

  // Orders
  getOrders: (params) => axiosClient.get('/admin/orders', { params }),
  getOrderDetail: (id) => axiosClient.get(`/admin/orders/${id}`),
  updateOrderStatus: (id, payload) => axiosClient.patch(`/admin/orders/${id}/status`, payload),

  // Users
  getUsers: (params) => axiosClient.get('/admin/users', { params }),
  updateUserStatus: (id, payload) => axiosClient.patch(`/admin/users/${id}/status`, payload),
  updateUserRole: (id, payload) => axiosClient.patch(`/admin/users/${id}/role`, payload),

  // Reviews
  getReviews: (params) => axiosClient.get('/admin/reviews', { params }),
  updateReviewVisibility: (id, payload) => axiosClient.patch(`/admin/reviews/${id}`, payload),
  deleteReview: (id) => axiosClient.delete(`/admin/reviews/${id}`),

  // FAQs
  getFaqs: (params) => axiosClient.get('/admin/faqs', { params }),
  createFaq: (payload) => axiosClient.post('/admin/faqs', payload),
  updateFaq: (id, payload) => axiosClient.put(`/admin/faqs/${id}`, payload),
  deleteFaq: (id) => axiosClient.delete(`/admin/faqs/${id}`),
}
