import type { CSSProperties, MouseEventHandler } from 'react'
import styles from './Button.module.css'

interface Props {
  text: string
  variant?: 'primary' | 'ghost'
  width?: CSSProperties['width']
  height?: CSSProperties['height']
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: MouseEventHandler<HTMLButtonElement>
}

// Универсальная кнопка с пропсами. Домашка 01.12 — width и height, вместо
// подбора ширины на глаз прямо в стилях.
export default function Button({
  text,
  variant = 'primary',
  width = '100%',
  height = 46,
  type = 'button',
  disabled,
  onClick,
}: Props) {
  return (
    <button
      type={type}
      className={[styles.button, variant === 'ghost' ? styles.ghost : styles.primary].join(' ')}
      style={{ width, height }}
      disabled={disabled}
      onClick={onClick}
    >
      {text}
    </button>
  )
}
