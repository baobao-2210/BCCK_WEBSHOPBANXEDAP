import axiosClient from './axiosClient'

export const cartApi = {
  getCart: () => axiosClient.get('/cart'),
  addItem: (payload) => axiosClient.post('/cart/items', payload),
  updateItem: (itemId, payload) => axiosClient.put(`/cart/items/${itemId}`, payload),
  removeItem: (itemId) => axiosClient.delete(`/cart/items/${itemId}`),
}
