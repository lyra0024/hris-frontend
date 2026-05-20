import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 422) {
      return Promise.reject({
        type: 'validation',
        errors: (error.response.data?.errors ?? {}) as Record<string, string[]>,
        message: error.response.data?.message || 'Validation failed',
      })
    }
    return Promise.reject({
      type: 'error',
      message:
        error.response?.data?.message ||
        error.message ||
        'An unexpected error occurred',
    })
  },
)

export default api
