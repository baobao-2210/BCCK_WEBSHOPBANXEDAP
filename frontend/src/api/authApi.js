import axiosClient from './axiosClient'

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1'

export const authApi = {
  register: (payload) => axiosClient.post('/auth/register', payload),
  verifyEmail: (payload) => axiosClient.post('/auth/verify-email', payload),
  resendVerification: (payload) => axiosClient.post('/auth/resend-verification', payload),
  login: (payload) => axiosClient.post('/auth/login', payload),
  logout: () => axiosClient.post('/auth/logout'),
  forgotPassword: (payload) => axiosClient.post('/auth/forgot-password', payload),
  verifyResetOtp: (payload) => axiosClient.post('/auth/verify-reset-otp', payload),
  resetPassword: (payload) => axiosClient.post('/auth/reset-password', payload),
  getProfile: () => axiosClient.get('/profile'),
  updateProfile: (payload) => axiosClient.put('/profile', payload),
  changePassword: (payload) => axiosClient.put('/profile/password', payload),
  getGoogleOAuthUrl: () => `${API_BASE}/auth/google`,
  getFacebookOAuthUrl: () => `${API_BASE}/auth/facebook`,
}
