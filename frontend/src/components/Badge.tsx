import type { ReactNode } from 'react'
import styles from './Badge.module.css'

// 색의 "의미". MCP 상태처럼 화면마다 다른 값은 화면 쪽에서 tone으로 바꿔서 넘긴다.
//   예) CONNECTED → 'success', FAILED → 'danger'
type BadgeTone = 'success' | 'danger' | 'warning' | 'neutral' | 'info'

type BadgeProps = {
  tone?: BadgeTone
  dot?: boolean // true면 글자 앞에 색 점을 찍고, 글자는 기본색으로 둔다
  children: ReactNode // 태그 사이에 넣은 내용: <Badge>연결됨</Badge>
}

function Badge({ tone = 'neutral', dot = false, children }: BadgeProps) {
  // dot이면 점에만 색, 아니면 배경에 색
  const className = [styles.badge, dot ? styles.withDot : styles[tone]].join(' ')

  return (
    <span className={className}>
      {dot && <span className={`${styles.dot} ${styles[tone]}`} aria-hidden="true" />}
      {children}
    </span>
  )
}

export default Badge
