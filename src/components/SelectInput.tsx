import type { ActionCreatorWithPayload } from '@reduxjs/toolkit'
import type { AppDispatch } from '../store/store'
import type { Station } from '../types/station'
import styles from './SelectInput.module.css'

interface Props {
  direction: string
  action: ActionCreatorWithPayload<string>
  description: string
  stations: Station[]
  dispatch: AppDispatch
}

// Один и тот же селект для Departure и Arrival — вынесен, чтобы не копировать разметку.
export default function SelectInput({ direction, action, description, stations, dispatch }: Props) {
  return (
    <select
      className={styles.select}
      value={direction}
      required
      onChange={(event) => dispatch(action(event.target.value))}
    >
      <option value="">{description}</option>
      {stations.map((station) => (
        <option key={station.code} value={station.name}>
          {station.name}
        </option>
      ))}
    </select>
  )
}
