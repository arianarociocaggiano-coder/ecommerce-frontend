import { api, form } from './api'
export const getUsers = () => api.get('/users')
export const createUser = (u) => api.post('/users', form(u))
export const updateUser = (id, u) => api.put('/users/' + id, form(u))
export const deleteUser = (id) => api.delete('/users/' + id)
