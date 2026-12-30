import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api, errorText } from '../api'
import { useGet, type RequestState } from '../useGet'
import type { Booking } from '../types'
import { RequestError } from '../components/RequestError'
import s from '../App.module.css'

export function BookingsPage() {
  const { state, retry } = useGet<Booking[]>('/bookings/')
  const [removal, setRemoval] = useState<RequestState<Booking> | null>(null)

  async function cancel(booking: Booking) {
    if (!window.confirm('Отменить бронь в ' + booking.hotel.name + '?')) return

    setRemoval({ status: 'loading' })
    try {
      const response = await api.delete<Booking>('/bookings/' + booking.id)
      setRemoval({ status: 'data', data: response.data })
      retry()
    } catch (error) {
      setRemoval({ status: 'error', message: errorText(error) })
    }
  }

  if (state.status === 'loading') return <p className={s.notice}>Загружаем брони…</p>
  if (state.status === 'error') return <RequestError message={state.message} retry={retry} />

  return (
    <>
      <h1>Мои брони</h1>
      {removal?.status === 'loading' && <p>Отменяем бронь…</p>}
      {removal?.status === 'error' && <p className={s.error} role="alert">{removal.message}</p>}
      {removal?.status === 'data' && <p role="status">Бронь №{removal.data.id} отменена.</p>}
      {state.data.length === 0 && (
        <div className={s.notice}>
          <p>У вас пока нет бронирований.</p>
          <Link className={s.primary} to="/hotels">Найти отель</Link>
        </div>
      )}
      {state.data.map(item => (
        <article className={s.booking} key={item.id}>
          <img src={item.hotel.image} alt="" />
          <div>
            <h2><Link to={'/hotels/' + item.hotel_id}>{item.hotel.name}</Link></h2>
            <p>{item.check_in} → {item.check_out}</p>
            <p>Бронь №{item.id} · Гостей — {item.guests} · ${item.total}</p>
          </div>
          <button className={s.secondary} disabled={removal?.status === 'loading'}
            onClick={() => cancel(item)}>Отменить бронь</button>
        </article>
      ))}
    </>
  )
}
