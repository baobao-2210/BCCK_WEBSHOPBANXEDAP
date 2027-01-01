import { create } from 'zustand'
import { authApi } from '@/api/authApi'

function loadStoredUser() {
  try {
    const raw = localStorage.getItem('auth_user')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const useAuthStore = create((set, get) => ({
  user: loadStoredUser(),
  token: localStorage.getItem('access_token') || null,

  setAuth: (user, token) => {
    if (token) localStorage.setItem('access_token', token)
    if (user) localStorage.setItem('auth_user', JSON.stringify(user))
    set({ user, token })
  },

  mockLogin: ({ email, name }) => {
    const user = {
      id: 101,
      name: name || email.split('@')[0] || 'Khách hàng Velozone',
      email,
      role: email.toLowerCase().includes('admin') ? 'admin' : 'user',
      phone: '0909 888 666',
      address: '128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
    }
    const token = `mock-jwt-${Date.now()}`
    localStorage.setItem('access_token', token)
    localStorage.setItem('auth_user', JSON.stringify(user))
    set({ user, token })
    return user
  },

  setUser: (user) => {
    if (user) localStorage.setItem('auth_user', JSON.stringify(user))
    set({ user })
  },

  logout: async () => {
    const token = get().token
    if (token && !token.startsWith('mock-jwt-')) {
      try {
        await authApi.logout()
      } catch {
        // Ignore API error on logout
      }
    }
    localStorage.removeItem('access_token')
    localStorage.removeItem('auth_user')
    localStorage.removeItem('velozone_mock_cart_v2')
    set({ user: null, token: null })
  },
}))
