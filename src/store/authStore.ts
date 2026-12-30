import { create } from 'zustand'

interface AuthStore {
  token: string | null
  login: () => void
  logout: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  token: localStorage.getItem('token'),

  login: () => {
    localStorage.setItem('token', 'fake-token')
    set({ token: 'fake-token' })
  },

  logout: () => {
    localStorage.removeItem('token')
    set({ token: null })
  },
}))