import axios from 'axios'

const API_BASE_URL = 'http://localhost:8888'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    console.log('🔑 Request interceptor - token:', token ? 'exists' : 'not found')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
      console.log('🔑 Request interceptor - added Authorization header')
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('currentUser')
      // Don't redirect here, let the app handle it
      console.log('🔒 Token expired, cleared from storage')
    }
    return Promise.reject(error)
  }
)

export const authService = {
  login: (form) => api.post('/api/v1/auth/token', form),
  
  logout: (token) => api.post('/api/v1/auth/logout', { token }),
  
  introspect: (token) => api.post('/api/v1/auth/introspect', { token }),
  
  getUserByUsername: (username) => api.get(`/api/v1/users/username/${username}`),
  
  register: (userData) => api.post('/api/v1/users', userData),
}

export default api
