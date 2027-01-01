import axiosClient from './axiosClient'

export const orderApi = {
  createOrder: (payload) => axiosClient.post('/orders', payload),
  getOrders: (params) => axiosClient.get('/orders', { params }),
  getOrderDetail: (orderCode) => axiosClient.get(`/orders/${orderCode}`),
  cancelOrder: (orderCode) => axiosClient.post(`/orders/${orderCode}/cancel`),
  createStripeCheckout: (payload) => axiosClient.post('/payments/stripe/checkout', payload),
  verifyStripeSession: (payload) => axiosClient.post('/payments/stripe/verify', payload),
}
