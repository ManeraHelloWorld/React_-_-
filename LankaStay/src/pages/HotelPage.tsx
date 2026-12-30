import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Star } from 'lucide-react'
import { useGet } from '../useGet'
import type { Hotel } from '../types'
import { FavoriteButton } from '../components/HotelCard'
import { RequestError } from '../components/RequestError'
import { BookingForm } from '../components/BookingForm'
import s from '../App.module.css'

interface HotelPageProps {
  booking?: boolean
}

export function HotelPage({ booking = false }: HotelPageProps) {
  const { id } = useParams<{ id: string }>()
  if (!id || !/^\d+$/.test(id)) {
    return <p className={s.notice}>Отель не найден. <Link to="/">На главную</Link></p>
  }

  return <HotelContent id={id} booking={booking} />
}

interface ContentProps {
  id: string
  booking: boolean
}

function HotelContent({ id, booking }: ContentProps) {
  const { state, retry } = useGet<Hotel>('/hotels/' + id)
  if (state.status === 'loading') return <p className={s.notice}>Загружаем отель…</p>
  if (state.status === 'error') return <RequestError message={state.message} retry={retry} />

  const hotel = state.data
  if (booking) return <BookingForm hotel={hotel} />

  return (
    <>
      <Link to="/" className={s.back}><ArrowLeft size={18} /> На главную</Link>
      <div className={s.title}>
        <h1>{hotel.name}</h1>
        <p>{hotel.city}, {hotel.country} <Star size={16} /> {hotel.rating}</p>
      </div>
      <div className={s.gallery}>
        <img src={hotel.image} alt={hotel.name} />
        <img src={hotel.photos[0]} alt="Интерьер номера" />
        <img src={hotel.photos[1]} alt="Ванная комната" />
        <FavoriteButton hotel={hotel} />
      </div>
      <div className={s.about}>
        <section>
          <h2>Об отеле</h2>
          <p>{hotel.description}</p>
          <div className={s.amenities}>
            {hotel.amenities.map(name => <span key={name}><Check size={17} />{name}</span>)}
          </div>
        </section>
        <div className={s.panel}>
          <p>Гостей в номере — до {hotel.max_guests}</p>
          <p><b>${hotel.price}</b> за ночь</p>
          <Link className={s.primary} to={'/booking/' + hotel.id}>Забронировать</Link>
        </div>
      </div>
    </>
  )
}
