import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 15000,
})

api.interceptors.response.use(
  r  => r,
  err => {
    console.error('[API Error]', err.response?.status, err.message)
    return Promise.reject(err)
  }
)

export const getSummary       = ()         => api.get('/summary').then(r => r.data)
export const getProducts      = (p = {})   => api.get('/products', { params: p }).then(r => r.data)
export const getProductTrend  = ()         => api.get('/products/trend').then(r => r.data)
export const getCategories    = ()         => api.get('/products/categories').then(r => r.data)
export const getSocial        = ()         => api.get('/social').then(r => r.data)
export const getSocialRaw     = ()         => api.get('/social/raw').then(r => r.data)
export const getTraffic       = ()         => api.get('/traffic').then(r => r.data)
export const getAds           = ()         => api.get('/ads').then(r => r.data)
export const getAdsByPlatform = ()         => api.get('/ads/by-platform').then(r => r.data)
export const getPipelineLogs  = ()         => api.get('/pipeline/logs').then(r => r.data)
export const triggerPipeline  = ()         => api.post('/pipeline/run').then(r => r.data)
