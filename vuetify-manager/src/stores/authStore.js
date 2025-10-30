import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('access_token') || null,
    user: null
  }),

  getters: {
    isAuthenticated(state) {
      return !!state.token
    }
  },

  actions: {
    setToken(t) {
      this.token = t || null
      if (t) localStorage.setItem('access_token', t)
      else localStorage.removeItem('access_token')
    },

    clearToken() {
      this.token = null
      localStorage.removeItem('access_token')
      this.user = null
    },

    setUser(u) {
      this.user = u || null
    }
  }
})