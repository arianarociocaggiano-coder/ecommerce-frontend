import { api, form } from './api'
const normalize = (p) => ({
  ...p,
  categoryId: p.category?.id,
  category: p.category?.name || 'Sin categoría',
})
export const getProducts = () =>
  api.get('/products').then((data) => data.map(normalize))
export const getProductById = (id) => api.get('/products/' + id).then(normalize)
export const createProduct = (p) => api.post('/products', form(p))
export const updateProduct = (id, p) => api.put('/products/' + id, form(p))
export const deleteProduct = (id) => api.delete('/products/' + id)
export const getCategories = () => api.get('/categories')
