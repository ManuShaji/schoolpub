import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
})

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')

  // Initialize headers if not exists
  if (!config.headers) {
    config.headers = {}
  }

  // Add Authorization header
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`
  }

  // Set Content-Type only for non-FormData requests
  if (!(config.data instanceof FormData)) {
    if (!config.headers['Content-Type']) {
      config.headers['Content-Type'] = 'application/json'
    }
  }

  return config
}, (error) => {
  return Promise.reject(error)
})

// News API
export const newsAPI = {
  getAll: () => api.get('/news'),
  getLatest: () => api.get('/news/latest'),
  getById: (id) => api.get(`/news/${id}`),
  create: (news) => api.post('/news', news),
  update: (id, news) => api.put(`/news/${id}`, news),
  delete: (id) => api.delete(`/news/${id}`),
}

// Gallery API
export const galleryAPI = {
  getAll: () => api.get('/gallery'),
  getLatest: () => api.get('/gallery/latest'),
  getByEventTag: (eventTag) => api.get(`/gallery/event/${eventTag}`),
  getById: (id) => api.get(`/gallery/${id}`),
  upload: (formData) => api.post('/gallery/upload', formData),
  uploadBatch: (formData) => api.post('/gallery/upload/batch', formData),
  delete: (id) => api.delete(`/gallery/${id}`),
}

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  requestReset: (payload) => api.post('/auth/request-reset', payload),
  resetPassword: (payload) => api.post('/auth/reset-password', payload),
}

// Results API
export const resultsAPI = {
  search: (params) => api.get('/results/search', { params }),
  getAcademicYears: () => api.get('/results/academic-years'),
  getExamTypes: () => api.get('/results/exam-types'),
  create: (result) => api.post('/results', result),
  bulkCreate: (results) => api.post('/results/bulk', results),
  update: (id, result) => api.put(`/results/${id}`, result),
  delete: (id) => api.delete(`/results/${id}`),
  getByClass: (params) => api.get('/results/class', { params }),
}

// Class Reports API
export const classReportsAPI = {
  getReports: (params) => api.get('/class-reports', { params }),
  getById: (id) => api.get(`/class-reports/${id}`),
  searchMarks: (params) => api.get('/class-reports/search-marks', { params }),
  upload: (formData) => api.post('/class-reports/upload', formData),
  delete: (id) => api.delete(`/class-reports/${id}`),
}

export default api