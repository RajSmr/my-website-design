import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

export const servicesAPI = {
  getAll: (params = {}) => api.get('/services/', { params }),
  getById: (id) => api.get(`/services/${id}/`),
};

export const projectsAPI = {
  getAll: (params = {}) => api.get('/projects/', { params }),
  getById: (id) => api.get(`/projects/${id}/`),
  getFeatured: () => api.get('/projects/', { params: { featured: true } }),
};

export const testimonialsAPI = {
  getAll: (params = {}) => api.get('/testimonials/', { params }),
  getFeatured: () => api.get('/testimonials/', { params: { featured: true } }),
};

export const blogAPI = {
  getAll: (params = {}) => api.get('/blog/', { params }),
  getBySlug: (slug) => api.get(`/blog/${slug}/`),
};

export const enquiryAPI = {
  submit: (data) => api.post('/enquiry/', data),
};

export const statsAPI = {
  get: () => api.get('/stats/'),
};

export default api;
