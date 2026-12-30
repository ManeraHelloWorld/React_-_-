import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../auth'
import { useGet } from '../useGet'
import type { User } from '../types'
import { RequestError } from './RequestError'
import s from '../App.module.css'

export function PrivateRoute() {
  const token = useAuth(store => store.token)
  const location = useLocation()

  if (!token) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }
  return <CheckToken />
}

function CheckToken() {
  const { state, retry } = useGet<User>('/auth/me')

  if (state.status === 'loading') return <p className={s.notice}>Проверяем вход…</p>
  if (state.status === 'error') return <RequestError message={state.message} retry={retry} />
  return <Outlet />
}
