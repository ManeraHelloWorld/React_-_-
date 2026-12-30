import { useEffect } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './auth'
import { PrivateRoute } from './components/PrivateRoute'
import { CatalogPage } from './pages/CatalogPage'
import { HotelPage } from './pages/HotelPage'
import { BookingsPage } from './pages/BookingsPage'
import { LoginPage } from './pages/LoginPage'
import s from './App.module.css'

export default function App() {
  const { token, logout } = useAuth()
  const { pathname } = useLocation()

  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <>
      <header className={s.header}>
        <div className={s.bar}>
          <Link className={s.logo} to="/"><span>Lanka</span>Stay.</Link>
          <nav aria-label="Меню">
            <NavLink to="/">Главная</NavLink>
            <NavLink to="/hotels">Отели</NavLink>
            <NavLink to="/favorites">Избранное</NavLink>
            <NavLink to="/bookings">Мои брони</NavLink>
          </nav>
          {token
            ? <button className={s.secondary} onClick={logout}>Выйти</button>
            : <Link className={s.primary} to="/login">Войти</Link>}
        </div>
      </header>

      <main className={s.main}>
        <Routes>
          <Route path="/" element={<CatalogPage mode="home" />} />
          <Route path="/hotels" element={<CatalogPage mode="search" />} />
          <Route path="/favorites" element={<CatalogPage mode="favorites" />} />
          <Route path="/hotels/:id" element={<HotelPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route element={<PrivateRoute />}>
            <Route path="/booking/:id" element={<HotelPage booking />} />
            <Route path="/bookings" element={<BookingsPage />} />
          </Route>
          <Route path="*" element={
            <div className={s.notice}>
              <h1>404 · Страница не найдена</h1>
              <Link className={s.primary} to="/">На главную</Link>
            </div>
          } />
        </Routes>
      </main>

      <footer className={s.footer}>
        <Link className={s.logo} to="/"><span>Lanka</span>Stay.</Link>
        <span>Учебный проект · Бронирования без оплаты</span>
      </footer>
    </>
  )
}
