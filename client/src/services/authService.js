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
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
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
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authService = {
  login: (credentials) => api.post('/auth/token', credentials),
  
  logout: (token) => api.post('/auth/logout', { token }),
  
  introspect: (token) => api.post('/auth/introspect', { token }),
  
  getUserByUsername: (username) => api.get(`/api/users/get-by-username?username=${username}`),
  
  register: (userData) => api.post('/api/users/create', userData),
}

export default api
