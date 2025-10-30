import axios from 'axios'
import { useAuthStore } from '@/stores/authStore'
import router from '@/router' 

const baseURL = import.meta.env.VITE_API_BASE_URL || 'https://project-management-barakah.vercel.app/api'

const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' }
})

api.interceptors.request.use(
  (config) => {
    try {
      const auth = useAuthStore()
      const token = (auth && auth.token) || localStorage.getItem('access_token')
      if (token) config.headers.Authorization = `Bearer ${token}`
    } catch (e) {
     
    }
    return config
  },
  (err) => Promise.reject(err)
)

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status
    if (status === 401) {
      try {
        const auth = useAuthStore()
        if (auth && typeof auth.clearToken === 'function') auth.clearToken()
      } catch (_) {
        localStorage.removeItem('access_token')
      }
      if (router) {
        router.push({ name: 'Login2' }).catch(() => {})
      }
    }
    return Promise.reject(err)
  }
)

export default api
