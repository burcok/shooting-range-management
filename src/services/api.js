import axios from 'axios'
import router from '../router'
import { useAuthStore } from '../store/authStore'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true // refresh token cookie kullanımına göre değişir
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const status = error?.response?.status
    const auth = useAuthStore()

    // 401 -> token expired or invalid -> try refresh flow or logout
    if (status === 401) {
      try {
        // Eğer refresh token backend tarafından cookie ile yönetiliyorsa:
        await api.post('/auth/refresh') // backend returns new access token or 401
        return api.request(error.config) // repeat original request
      } catch (refreshError) {
        auth.logout()
        router.push('/login')
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export default api
