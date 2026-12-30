import { MapPin, Search } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSearch } from '../store'
import { TripFields } from './TripFields'
import s from '../App.module.css'

interface SearchProps {
  cities: string[]
}

export function SearchForm({ cities }: SearchProps) {
  const saved = useSearch()
  const [trip, setTrip] = useState(saved.trip)
  const [city, setCity] = useState(saved.city)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (trip.check_out <= trip.check_in) {
      setError('Выезд должен быть позже заезда.')
      return
    }
    setError('')
    saved.search(trip, city)
    navigate('/hotels')
  }

  return (
    <form onSubmit={submit} className={s.search}>
      <TripFields trip={trip} onChange={setTrip} />
      <label className={s.field}>
        <MapPin size={21} />
        <select value={city} aria-label="Город" onChange={event => setCity(event.target.value)}>
          <option value="">Все города</option>
          {cities.map(name => <option key={name}>{name}</option>)}
        </select>
      </label>
      <button className={s.primary}><Search size={19} /> Найти</button>
      {error && <p role="alert" className={s.error}>{error}</p>}
    </form>
  )
}
