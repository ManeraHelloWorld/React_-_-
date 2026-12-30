import axios from 'axios'
import { useAuth } from './auth'

export const api = axios.create({ baseURL: '/api', timeout: 10000 })

api.interceptors.request.use((config) => {
  const token = useAuth.getState().token
  if (token) {
    config.headers.Authorization = 'Bearer ' + token
  }
  return config
})

api.interceptors.response.use(
  response => response,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      useAuth.getState().logout()
    }
    return Promise.reject(error)
  },
)

export function errorText(error: unknown): string {
  if (axios.isAxiosError<{ detail: unknown }>(error)) {
    const detail = error.response?.data?.detail
    if (typeof detail === 'string') return detail
    if (error.response?.status === 422) return 'Проверьте заполненные поля.'
  }
  return 'Не удалось получить ответ от сервера. Попробуйте ещё раз.'
}
