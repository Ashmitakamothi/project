import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// News API
export const newsAPI = {
    getAll: (params = {}) => api.get('/news', { params }),
    getById: (id) => api.get(`/news/${id}`),
    create: (data) => api.post('/news', data),
    update: (id, data) => api.put(`/news/${id}`, data),
    togglePublish: (id) => api.patch(`/news/${id}/toggle-publish`),
    delete: (id) => api.delete(`/news/${id}`)
};

// Categories API
export const categoriesAPI = {
    getAll: () => api.get('/categories'),
    create: (data) => api.post('/categories', data),
    update: (id, data) => api.put(`/categories/${id}`, data),
    delete: (id) => api.delete(`/categories/${id}`)
};

export const settingsAPI = {
    get: () => api.get('/settings'),
    update: (data) => api.put('/settings', data)
};

// Videos API
export const videosAPI = {
    getAll: () => api.get('/videos'),
    create: (data) => api.post('/videos', data),
    delete: (id) => api.delete(`/videos/${id}`)
};

// Media API
export const mediaAPI = {
    getAll: () => api.get('/media'),
    upload: (formData) => api.post('/media/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    }),
    delete: (id) => api.delete(`/media/${id}`)
};

// Ads API
export const adsAPI = {
    getAll: (params) => api.get('/ads', { params }),
    create: (data) => api.post('/ads', data),
    update: (id, data) => api.put(`/ads/${id}`, data),
    delete: (id) => api.delete(`/ads/${id}`)
};

// Bulletins API
export const bulletinsAPI = {
    getAll: () => api.get('/bulletins'),
    create: (data) => api.post('/bulletins', data),
    delete: (id) => api.delete(`/bulletins/${id}`)
};

export default api;
