import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { api, errorText } from '../api'
import { useAuth } from '../auth'
import type { LoginData, Token } from '../types'
import type { RequestState } from '../useGet'
import s from '../App.module.css'

export function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [state, setState] = useState<RequestState<Token> | null>(null)
  const { login, token } = useAuth()
  const location = useLocation()

  if (token) return <Navigate to={location.state?.from ?? '/'} replace />

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (username.trim().length < 3 || password.length < 6) {
      setState({ status: 'error', message: 'Логин должен содержать минимум 3 символа, пароль — 6.' })
      return
    }

    const form: LoginData = { username: username.trim(), password }
    setState({ status: 'loading' })
    try {
      const response = await api.post<Token>('/auth/login', form)
      setState({ status: 'data', data: response.data })
      login(response.data.access_token)
    } catch (error) {
      setState({ status: 'error', message: errorText(error) })
    }
  }

  return (
    <div className={s.login}>
      <div className={s.loginPhoto} aria-hidden="true">
        <span className={s.logo}><span>Lanka</span>Stay.</span>
      </div>
      <form className={s.form} onSubmit={handleSubmit} noValidate>
        <h1>Вход в аккаунт</h1>
        <p>Для проверки используйте логин <b>student</b> и пароль <b>123456</b>.</p>
        <label>Логин
          <input autoComplete="username" value={username}
            onChange={event => setUsername(event.target.value)} />
        </label>
        <label>Пароль
          <input type="password" autoComplete="current-password" value={password}
            onChange={event => setPassword(event.target.value)} />
        </label>
        {state?.status === 'error' && <p role="alert" className={s.error}>{state.message}</p>}
        <button className={s.primary} disabled={state?.status === 'loading'}>
          {state?.status === 'loading' ? 'Проверяем…' : 'Войти'}
        </button>
        <Link to="/">На главную</Link>
      </form>
    </div>
  )
}
