import type { ReactNode } from 'react'
import styles from './Card.module.css'

type CardProps = {
  title?: ReactNode // 카드 위쪽 제목 (없으면 그리지 않는다)
  actions?: ReactNode // 제목 오른쪽 버튼 자리
  children: ReactNode // 카드 안 내용
  className?: string
}

function Card({ title, actions, children, className }: CardProps) {
  return (
    <section className={[styles.card, className].filter(Boolean).join(' ')}>
      {(title || actions) && (
        <header className={styles.header}>
          {title && <h2 className={styles.title}>{title}</h2>}
          {actions}
        </header>
      )}
      {children}
    </section>
  )
}

export default Card
