import { UsersRound } from 'lucide-react'
import type { Trip } from '../types'
import { dateAfter } from '../store'
import s from '../App.module.css'

interface TripProps {
  trip: Trip
  onChange: (trip: Trip) => void
  maxGuests?: number
}

export function TripFields({ trip, onChange, maxGuests = 4 }: TripProps) {
  return (
    <>
      <label className={s.field}>
        Заезд
        <input type="date" required min={dateAfter(0)} value={trip.check_in}
          onChange={event => onChange({ ...trip, check_in: event.target.value })} />
      </label>
      <label className={s.field}>
        Выезд
        <input type="date" required min={trip.check_in} value={trip.check_out}
          onChange={event => onChange({ ...trip, check_out: event.target.value })} />
      </label>
      <label className={s.field}>
        <UsersRound size={20} /> Гости
        <select value={trip.guests}
          onChange={event => onChange({ ...trip, guests: Number(event.target.value) })}>
          {[1, 2, 3, 4].slice(0, maxGuests).map(n => <option key={n}>{n}</option>)}
        </select>
      </label>
    </>
  )
}
