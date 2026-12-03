import type { Train, TrainClass } from './trainsTypes'

// Поля пассажира — как на консультации 01.12: имя, телефон, почта, дата рождения.
export interface Passenger {
  id: number
  fullName: string
  phoneNumber: string
  email: string
  dateOfBirth: string
}

export interface Meal {
  name: string
  price: number
}

export interface Promo {
  code: string
  label: string
  discount: number
}

export interface BookingState {
  from: string
  to: string
  date: string
  passengersCount: number
  train: Train | null
  trainClass: TrainClass | null
  passengers: Passenger[]
  meal: Meal | null
  baggage: number
  promo: string
  discount: number
}

export const BAGGAGE_PRICE = 350
export const SERVICE_CHARGE = 50
