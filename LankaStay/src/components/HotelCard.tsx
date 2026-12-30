import { Heart, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useFavorites } from '../store'
import type { Hotel } from '../types'
import s from '../App.module.css'

interface HotelProps {
  hotel: Hotel
}

export function FavoriteButton({ hotel }: HotelProps) {
  const { ids, toggle } = useFavorites()
  const saved = ids.includes(hotel.id)

  return (
    <button className={s.heart} onClick={() => toggle(hotel.id)}
      aria-label={'Избранное — ' + hotel.name} aria-pressed={saved}>
      <Heart size={20} fill={saved ? 'currentColor' : 'none'} />
    </button>
  )
}

export function HotelCard({ hotel }: HotelProps) {
  return (
    <article className={s.card}>
      <Link to={'/hotels/' + hotel.id}>
        <img src={hotel.image} alt="" loading="lazy" />
        <span className={s.price}><b>${hotel.price}</b> за ночь</span>
        <div className={s.caption}>
          <h3>{hotel.name}</h3>
          <p>{hotel.city}, {hotel.country}</p>
          <span className={s.rating}><Star size={15} fill="currentColor" /> {hotel.rating}</span>
        </div>
      </Link>
      <FavoriteButton hotel={hotel} />
    </article>
  )
}
