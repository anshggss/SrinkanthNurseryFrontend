import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error);
    throw error;
  }
);

export const nurseryApi = {
  // Company information
  getCompanyInfo: () => api.get('/company'),
  
  // Services
  getServices: () => api.get('/services'),
  getService: (id) => api.get(`/services/${id}`),
  
  // Projects
  getProjects: (category = '') => api.get(`/projects${category ? `?category=${category}` : ''}`),
  getProject: (id) => api.get(`/projects/${id}`),
  
  // Clients
  getClients: (type = '') => api.get(`/clients${type ? `?type=${type}` : ''}`),
  
  // Categories
  getCategories: () => api.get('/categories'),
  
  // Stats
  getStats: () => api.get('/stats'),
  
  // Contact
  submitContact: (data) => api.post('/contact', data),
};

export default api;
