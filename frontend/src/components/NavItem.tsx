import type { ReactNode } from 'react'
import styles from './NavItem.module.css'

type NavItemProps = {
  children: ReactNode // 메뉴 이름. 앞에 <Badge dot>을 넣어도 된다
  count?: number // 오른쪽 끝 숫자 (없으면 그리지 않는다)
  selected?: boolean
  onClick?: () => void
}

function NavItem({ children, count, selected = false, onClick }: NavItemProps) {
  const className = [styles.item, selected ? styles.selected : ''].filter(Boolean).join(' ')

  return (
    <button
      type="button"
      className={className}
      aria-current={selected ? 'page' : undefined} // 화면 읽기 프로그램에 "지금 선택됨"을 알린다
      onClick={onClick}
    >
      <span className={styles.label}>{children}</span>
      {/* count가 0일 때도 보여야 하므로 count && 가 아니라 undefined인지 비교한다 */}
      {count !== undefined && <span className={styles.count}>{count}</span>}
    </button>
  )
}

export default NavItem
