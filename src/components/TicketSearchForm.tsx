import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { setSearch } from '../store/slices/booking'
import { setFrom, setTo } from '../store/slices/searchCities'
import { getStations } from '../api/getStations'
import SelectInput from './SelectInput'
import styles from './TicketSearchForm.module.css'

interface Props {
  variant?: 'hero' | 'compact'
}

// Один компонент на главную и на страницу результатов — как на консультации 17.11.
// Вариант вида переключается необязательным пропсом, стили собираются массивом.
export default function TicketSearchForm({ variant = 'hero' }: Props) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const booking = useAppSelector((state) => state.Booking)
  const { from, to } = useAppSelector((state) => state.SearchCities)

  // Список станций из API. Живёт в кэше React Query, в Redux не дублируется.
  const { data: stations = [], isLoading, error } = useQuery({
    queryKey: ['stations'],
    queryFn: getStations,
  })

  const [date, setDate] = useState(booking.date)
  const [passengersCount, setPassengersCount] = useState(booking.passengersCount)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    dispatch(setSearch({ from, to, date, passengersCount }))
    navigate('/search-results')
  }

  return (
    <form
      className={[styles.form, variant === 'hero' ? styles.hero : styles.compact].join(' ')}
      onSubmit={handleSubmit}
    >
      <div className={styles.field}>
        <label className={styles.label}>Departure</label>
        <SelectInput
          direction={from}
          action={setFrom}
          description={isLoading ? 'Загружаю станции…' : 'Your City Station'}
          stations={stations}
          dispatch={dispatch}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Arrival</label>
        <SelectInput
          direction={to}
          action={setTo}
          description={isLoading ? 'Загружаю станции…' : 'Your City Station'}
          stations={stations}
          dispatch={dispatch}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="date">
          Date
        </label>
        <input
          id="date"
          className={styles.input}
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="passengers">
          Passengers
        </label>
        <select
          id="passengers"
          className={styles.input}
          value={passengersCount}
          onChange={(event) => setPassengersCount(Number(event.target.value))}
        >
          {[1, 2, 3, 4, 5, 6].map((count) => (
            <option key={count} value={count}>
              {count}
            </option>
          ))}
        </select>
      </div>

      <button className={styles.submit} type="submit" disabled={isLoading}>
        Ticket, Please!
      </button>

      {error && <p className={styles.error}>Станции не загрузились: {error.message}</p>}
    </form>
  )
}
