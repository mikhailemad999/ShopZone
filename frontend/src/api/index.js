import axios from 'axios'

const api = axios.create({
    baseURL: '/api',
    headers: { 'Content-Type': 'application/json' },
})

// Attach JWT token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// Auto-refresh token on 401
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const original = error.config
        if (error.response?.status === 401 && !original._retry) {
            original._retry = true
            const refresh = localStorage.getItem('refresh_token')
            if (refresh) {
                try {
                    const res = await axios.post('/api/auth/token/refresh/', { refresh })
                    localStorage.setItem('access_token', res.data.access)
                    original.headers.Authorization = `Bearer ${res.data.access}`
                    return api(original)
                } catch {
                    localStorage.clear()
                    window.location.href = '/login'
                }
            }
        }
        return Promise.reject(error)
    }
)

// Auth
export const authAPI = {
    register: (data) => api.post('/auth/register/', data),
    login: (data) => api.post('/auth/login/', data),
    logout: (refresh) => api.post('/auth/logout/', { refresh }),
    profile: () => api.get('/auth/profile/'),
    updateProfile: (data) => api.patch('/auth/profile/', data),
}

// Products
export const productsAPI = {
    list: (params) => api.get('/products/', { params }),
    detail: (id) => api.get(`/products/${id}/`),
    create: (data) => api.post('/products/', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
    update: (id, data) => api.patch(`/products/${id}/`, data, { headers: { 'Content-Type': 'multipart/form-data' } }),
    delete: (id) => api.delete(`/products/${id}/`),
}

// Categories
export const categoriesAPI = {
    list: () => api.get('/categories/'),
    create: (data) => api.post('/categories/', data),
    update: (slug, data) => api.patch(`/categories/${slug}/`, data),
    delete: (slug) => api.delete(`/categories/${slug}/`),
}

// Cart
export const cartAPI = {
    get: () => api.get('/cart/'),
    addItem: (product_id, quantity = 1) => api.post('/cart/', { product_id, quantity }),
    updateItem: (itemId, quantity) => api.put(`/cart/items/${itemId}/`, { quantity }),
    removeItem: (itemId) => api.delete(`/cart/items/${itemId}/`),
    clear: () => api.delete('/cart/'),
}

// Orders
export const ordersAPI = {
    list: () => api.get('/orders/'),
    detail: (id) => api.get(`/orders/${id}/`),
    checkout: (shipping_address) => api.post('/orders/checkout/', { shipping_address }),
    updateStatus: (id, status) => api.patch(`/orders/${id}/`, { status }),
}

// Analytics
export const analyticsAPI = {
    summary: () => api.get('/analytics/sales/'),
    chart: (period = 'monthly') => api.get('/analytics/sales/chart/', { params: { period } }),
    topProducts: () => api.get('/analytics/products/top/'),
    categoryStats: () => api.get('/analytics/categories/'),
}

export default api
