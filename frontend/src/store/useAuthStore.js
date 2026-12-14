import { create } from 'zustand'

function loadStoredUser() {
  try {
    const raw = localStorage.getItem('auth_user')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const useAuthStore = create((set) => ({
  user: loadStoredUser(),
  token: localStorage.getItem('access_token') || null,

  setAuth: (user, token) => {
    if (token) localStorage.setItem('access_token', token)
    if (user) localStorage.setItem('auth_user', JSON.stringify(user))
    set({ user, token })
  },

  setUser: (user) => {
    if (user) localStorage.setItem('auth_user', JSON.stringify(user))
    set({ user })
  },

  logout: () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('auth_user')
    set({ user: null, token: null })
  },
}))
