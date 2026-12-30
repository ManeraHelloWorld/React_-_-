import { useState, type FormEvent } from 'react'
import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { api, errorText } from '../api'
import { useSearch } from '../store'
import type { Booking, BookingCreate, Hotel } from '../types'
import type { RequestState } from '../useGet'
import { TripFields } from './TripFields'
import s from '../App.module.css'

interface StepsProps {
  step: number
}

function Steps({ step }: StepsProps) {
  return (
    <div className={s.steps} role="img" aria-label={'Шаг ' + step + ' из 3'}>
      {[1, 2, 3].map(number => (
        <span key={number} className={number <= step ? s.done : ''}
          aria-current={number === step ? 'step' : undefined}>
          {number <= step ? <Check /> : number}
        </span>
      ))}
    </div>
  )
}

interface BookingProps {
  hotel: Hotel
}

export function BookingForm({ hotel }: BookingProps) {
  const saved = useSearch(store => store.trip)
  const [trip, setTrip] = useState({
    ...saved, guests: Math.min(saved.guests, hotel.max_guests),
  })
  const [review, setReview] = useState(false)
  const [state, setState] = useState<RequestState<Booking> | null>(null)

  const day = 24 * 60 * 60 * 1000
  const nights = (Date.parse(trip.check_out) - Date.parse(trip.check_in)) / day
  const loading = state?.status === 'loading'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!review) {
      setReview(true)
      return
    }

    const order: BookingCreate = { ...trip, hotel_id: hotel.id }
    setState({ status: 'loading' })
    try {
      const response = await api.post<Booking>('/bookings/', order)
      setState({ status: 'data', data: response.data })
    } catch (error) {
      setState({ status: 'error', message: errorText(error) })
    }
  }

  if (state?.status === 'data') {
    return (
      <div className={s.notice}>
        <Steps step={3} />
        <img src="/images/success.png" width="210" alt="" />
        <h1>Бронь №{state.data.id} подтверждена</h1>
        <p>{hotel.name} · ${state.data.total} за проживание. Деньги не списываются.</p>
        <Link to="/bookings" className={s.primary}>Мои брони</Link>
      </div>
    )
  }

  return (
    <form onSubmit={submit}>
      <div className={s.title}>
        <Steps step={review ? 2 : 1} />
        <h1>{review ? 'Проверьте бронь' : 'Даты и гости'}</h1>
      </div>
      <div className={s.checkout}>
        <div>
          <img src={hotel.image} alt="" />
          <h2>{hotel.name}</h2>
          <p>{hotel.city}, {hotel.country}</p>
        </div>
        <div className={s.summary}>
          {review ? (
            <>
              <p>Заезд — {trip.check_in}</p>
              <p>Выезд — {trip.check_out}</p>
              <p>Гостей — {trip.guests}</p>
            </>
          ) : <TripFields trip={trip} onChange={setTrip} maxGuests={hotel.max_guests} />}
          {nights > 0
            ? <strong>${hotel.price} × {nights} = ${hotel.price * nights}</strong>
            : <p className={s.error}>Выезд должен быть позже заезда.</p>}
          <small>Учебная бронь без оплаты</small>
          {state?.status === 'error' && <p className={s.error} role="alert">{state.message}</p>}
          <button className={s.primary} disabled={loading || !(nights > 0)}>
            {loading ? 'Сохраняем…' : review ? 'Подтвердить бронь' : 'Продолжить'}
          </button>
          {review
            ? <button className={s.secondary} type="button" disabled={loading}
                onClick={() => { setReview(false); setState(null) }}>Изменить даты</button>
            : <Link className={s.secondary} to={'/hotels/' + hotel.id}>Вернуться к отелю</Link>}
        </div>
      </div>
    </form>
  )
}
