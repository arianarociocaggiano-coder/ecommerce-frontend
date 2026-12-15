import axios from 'axios'
export const api = axios.create({
  baseURL:
    (import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000').replace(
      /\/$/,
      '',
    ) + '/api',
  timeout: 30000,
})
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token && config.url !== '/users/login')
    config.headers.Authorization = 'Bearer ' + token
  return config
})
api.interceptors.response.use(
  (r) => r.data,
  (e) => {
    if (e.response?.status === 401 && e.config?.headers.Authorization)
      window.dispatchEvent(new Event('session-expired'))
    return Promise.reject(
      new Error(
        e.response?.data?.message ||
          'No se pudo conectar con el servidor. Volvé a intentar.',
      ),
    )
  },
)
export function form(values) {
  const data = new FormData()
  for (let [key, value] of Object.entries(values)) {
    if (value instanceof FileList) value = value[0]
    if (value != null && value !== '') data.append(key, value)
  }
  return data
}
