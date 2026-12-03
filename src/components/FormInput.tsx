import type { HTMLInputTypeAttribute } from 'react'
import styles from './FormInput.module.css'

interface Props {
  description: string
  type: HTMLInputTypeAttribute
  name: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  bgColor?: 'white' | 'grey'
}

// Один универсальный инпут вместо четырёх копий разметки — как на консультации 01.12.
export default function FormInput({
  description,
  type,
  name,
  placeholder,
  value,
  onChange,
  bgColor = 'white',
}: Props) {
  return (
    <label className={styles.field}>
      <span className={styles.description}>{description}</span>
      <input
        className={[styles.input, bgColor === 'grey' ? styles.grey : styles.white].join(' ')}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
    </label>
  )
}
