import type { ButtonHTMLAttributes } from 'react'
import styles from './Button.module.css'

// 버튼 종류. 문자열 리터럴 유니언이라 이 넷 말고는 쓸 수 없다.
type ButtonVariant = 'secondary' | 'primary' | 'danger' | 'dark'

// <button>이 원래 받는 모든 속성(onClick, disabled, type ...)에 variant 하나를 더한다.
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
}

function Button({
  variant = 'secondary', // 안 넘기면 기본 버튼
  type = 'button', // form 안에서 눌러도 제출되지 않게 기본값을 button으로
  className,
  ...rest // 나머지 속성(onClick, disabled, children ...)은 그대로 <button>에 넘긴다
}: ButtonProps) {
  // 기본 모양(styles.button) + 종류별 색(styles[variant]) + 밖에서 넘긴 클래스
  const classNames = [styles.button, styles[variant], className].filter(Boolean).join(' ')

  return <button type={type} className={classNames} {...rest} />
}

export default Button
