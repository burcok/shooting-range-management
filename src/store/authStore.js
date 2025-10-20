import { defineStore } from 'pinia'
import { loginUser, me } from '../services/authService'
import router from '../router'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null,
    loading: false
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
    userRole: (state) => state.user?.role || 'guest'
  },
  actions: {
    setToken(token) {
      this.token = token
      localStorage.setItem('token', token)
    },
    async login(credentials) {
      this.loading = true
      try {
        const { data } = await loginUser(credentials)
        this.token = data.token
        this.user = data.user
        localStorage.setItem('token', data.token)
        router.push('/')
      } finally {
        this.loading = false
      }
    },
    async fetchUser() {
      const { data } = await me()
      this.user = data
    },
    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('token')
      router.push('/login')
    }
  }
})
