import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppSelector } from '../store/hooks'
import type { Train, TrainClass } from '../types/trainsTypes'
import PassengerInfoForm from './PassengerInfoForm'
import BillDetails from './BillDetails'
import OffersList from './OffersList'
import MealBlock from './MealBlock'
import BaggageBlock from './BaggageBlock'
import Button from './Button'
import styles from './ReviewBookingForm.module.css'

interface Props {
  train: Train
  trainClass: TrainClass
}

// Вся «мясная» часть страницы Review Booking вынесена сюда (консультация 01.12):
// страница только достаёт поезд и класс и передаёт их пропсами.
export default function ReviewBookingForm({ train, trainClass }: Props) {
  const navigate = useNavigate()
  const passengers = useAppSelector((state) => state.Booking.passengers)
  const [error, setError] = useState('')

  const handleBookNow = () => {
    const filled = passengers.every((passenger) => passenger.fullName.trim().length > 1)
    if (!filled) {
      setError('Заполните имя каждого пассажира')
      return
    }
    setError('')
    navigate('/payment')
  }

  return (
    <div className={styles.layout}>
      <div>
        <section className={styles.passengers}>
          <h2 className={styles.sectionTitle}>Passengers</h2>
          {passengers.map((passenger, index) => (
            <PassengerInfoForm
              key={passenger.id}
              passenger={passenger}
              index={index}
              canRemove={passengers.length > 1}
            />
          ))}
        </section>

        <MealBlock />
        <OffersList />
        <BaggageBlock />
      </div>

      <aside className={styles.aside}>
        <BillDetails />
        <p className={styles.summary}>
          {train.id} {train.name} · класс {trainClass.type} · ₹{trainClass.price}
        </p>
        {error && <p className={styles.error}>{error}</p>}
        <Button text="Book Now" onClick={handleBookNow} />
        <Button text="Cancel" variant="ghost" onClick={() => navigate('/search-results')} />
      </aside>
    </div>
  )
}
