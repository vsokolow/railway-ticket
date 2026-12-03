import { useAppDispatch } from '../store/hooks'
import { removePassenger, updatePassenger } from '../store/slices/booking'
import type { Passenger } from '../types/booking'
import FormInput from './FormInput'
import styles from './PassengerInfoForm.module.css'

interface Props {
  passenger: Passenger
  index: number
  canRemove: boolean
}

// По консультации 01.12: это не <form>, а блок внутри одной большой формы.
// Сабмит-кнопка одна — внизу ReviewBookingForm.
export default function PassengerInfoForm({ passenger, index, canRemove }: Props) {
  const dispatch = useAppDispatch()

  const onChange = (
    field: 'fullName' | 'phoneNumber' | 'email' | 'dateOfBirth',
    value: string,
  ) => {
    dispatch(updatePassenger({ id: passenger.id, field, value }))
  }

  return (
    <section className={styles.block}>
      <header className={styles.head}>
        <span className={styles.legend}>Passenger {index + 1}</span>
        <button
          type="button"
          className={styles.remove}
          onClick={() => dispatch(removePassenger(passenger.id))}
          disabled={!canRemove}
        >
          Remove
        </button>
      </header>

      <div className={styles.grid}>
        <FormInput
          description="Full Name"
          type="text"
          name="fullName"
          placeholder="your name"
          value={passenger.fullName}
          onChange={(value) => onChange('fullName', value)}
        />
        <FormInput
          description="Phone number"
          type="text"
          name="phoneNumber"
          placeholder="+91"
          value={passenger.phoneNumber}
          onChange={(value) => onChange('phoneNumber', value)}
          bgColor="grey"
        />
        <FormInput
          description="Email"
          type="email"
          name="email"
          placeholder="your@email.com"
          value={passenger.email}
          onChange={(value) => onChange('email', value)}
        />
        <FormInput
          description="Date of Birth"
          type="text"
          name="dateOfBirth"
          placeholder="дд.мм.гггг"
          value={passenger.dateOfBirth}
          onChange={(value) => onChange('dateOfBirth', value)}
          bgColor="grey"
        />
      </div>
    </section>
  )
}
