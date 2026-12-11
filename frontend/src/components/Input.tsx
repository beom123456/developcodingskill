import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'
import styles from './Input.module.css'

// <input>이 원래 받는 모든 속성(value, onChange, placeholder ...)에 label, error를 더한다.
type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string // 값이 있으면 빨간 테두리와 오류 문구를 보여 준다
}

function Input({ label, error, id, className, ...rest }: InputProps) {
  // label과 input을 잇는 고유 id. 밖에서 id를 넘기면 그것을 쓴다.
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  const inputClassName = [styles.input, error ? styles.invalid : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={inputClassName}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...rest}
      />
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  )
}

export default Input
