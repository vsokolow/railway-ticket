import { Link } from 'react-router-dom'
import { useAppSelector } from '../store/hooks'
import ReviewBookingForm from '../components/ReviewBookingForm'
import styles from './ReviewBookingPage.module.css'

export default function ReviewBookingPage() {
  const { train, trainClass, from, to, date } = useAppSelector((state) => state.Booking)

  if (!train || !trainClass) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty">
            Бронь пока пустая — класс вагона не выбран.{' '}
            <Link to="/" className={styles.link}>
              Начать поиск
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const prettyDate = date
    ? new Date(date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
    : '—'

  return (
    <div className="page">
      <div className="container">
        <h1 className="pageTitle">Review your booking</h1>
        <p className="pageSubtitle">
          {from || 'Any station'} → {to || 'Any station'} · {prettyDate} · {train.id} {train.name} ·
          класс {trainClass.type}
        </p>

        <ReviewBookingForm train={train} trainClass={trainClass} />
      </div>
    </div>
  )
}
