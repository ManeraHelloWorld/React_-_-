import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useFavorites, useSearch } from '../store'
import { useGet } from '../useGet'
import type { Hotel } from '../types'
import { RequestError } from '../components/RequestError'
import { HotelCard } from '../components/HotelCard'
import { SearchForm } from '../components/SearchForm'
import s from '../App.module.css'

interface CatalogProps {
  mode: 'home' | 'search' | 'favorites'
}

export function CatalogPage({ mode }: CatalogProps) {
  const { state, retry } = useGet<Hotel[]>('/hotels/')
  const ids = useFavorites(store => store.ids)

  if (state.status === 'loading') return <p className={s.notice}>Загружаем отели…</p>
  if (state.status === 'error') return <RequestError message={state.message} retry={retry} />

  const hotels = state.data
  const cities = [...new Set(hotels.map(hotel => hotel.city))]
  const minPrice = Math.min(...hotels.map(hotel => hotel.price))

  if (mode === 'favorites') {
    const saved = hotels.filter(hotel => ids.includes(hotel.id))
    return (
      <>
        <h1>Избранное</h1>
        {saved.length === 0 && <p className={s.notice}>Нажмите на сердечко, чтобы сохранить отель. <Link to="/">Выбрать отель</Link></p>}
        <div className={s.grid}>{saved.map(hotel => <HotelCard key={hotel.id} hotel={hotel} />)}</div>
      </>
    )
  }

  if (mode === 'search') {
    return (
      <>
        <h1>Поиск отелей</h1>
        <SearchForm cities={cities} />
        <SearchResults />
      </>
    )
  }

  return (
    <>
      <section className={s.hero}>
        <div>
          <h1>Отдых мечты<br />на Шри-Ланке</h1>
          <p>Найдите свой уголок на острове — от уютного дома в горах до виллы у океана.</p>
          <a className={s.primary} href="#popular">Смотреть отели <ArrowRight size={19} /></a>
          <div className={s.stats}>
            <span><img src="/images/suitcase.png" alt="" /><b>от ${minPrice}</b> за ночь</span>
            <span><img src="/images/camera.png" alt="" /><b>{hotels.length}</b> отелей</span>
            <span><img src="/images/pin.png" alt="" /><b>{cities.length}</b> городов</span>
          </div>
        </div>
        <div className={s.heroImage}>
          <img src="/images/room.jpg" alt="Номер с балдахином у солнечного окна" />
        </div>
      </section>
      <SearchForm cities={cities} />
      <section id="popular">
        <h2>Популярные отели</h2>
        <div className={s.featured}>
          {hotels.slice(0, 5).map(hotel => <HotelCard key={hotel.id} hotel={hotel} />)}
        </div>
      </section>
      <h2>Ещё на острове</h2>
      <div className={s.grid}>
        {hotels.slice(5).map(hotel => <HotelCard key={hotel.id} hotel={hotel} />)}
      </div>
    </>
  )
}

function SearchResults() {
  const { trip, city } = useSearch()
  const url = '/hotels/?check_in=' + trip.check_in + '&check_out=' + trip.check_out
  const { state, retry } = useGet<Hotel[]>(url)

  if (state.status === 'loading') return <p className={s.notice}>Проверяем свободные номера…</p>
  if (state.status === 'error') return <RequestError message={state.message} retry={retry} />

  const matches = state.data.filter(hotel =>
    (!city || hotel.city === city) && hotel.max_guests >= trip.guests
  )

  return (
    <>
      <h2>Свободные отели · {matches.length}</h2>
      {matches.length === 0 && <p>Попробуйте другие даты, город или число гостей.</p>}
      <div className={s.grid}>
        {matches.map(hotel => <HotelCard key={hotel.id} hotel={hotel} />)}
      </div>
    </>
  )
}
