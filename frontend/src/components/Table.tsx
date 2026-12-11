import type { ReactNode } from 'react'
import styles from './Table.module.css'

// 열 하나의 정의. T는 한 줄(row)에 들어가는 데이터의 타입이다.
//   예) Table<McpServer>라면 render는 McpServer 하나를 받아 칸 내용을 돌려준다.
export type TableColumn<T> = {
  key: string // 열을 구분하는 고유 이름
  header: ReactNode // 머리글 칸 내용
  render: (row: T) => ReactNode // 이 줄의 데이터로 칸 내용을 만든다
  align?: 'left' | 'right' // 숫자 칸은 right
}

type TableProps<T> = {
  columns: TableColumn<T>[]
  rows: T[]
  rowKey: (row: T) => string // 줄마다 고유한 값 (React가 줄을 구분할 때 쓴다)
  emptyText?: ReactNode // rows가 비었을 때 보여 줄 문구
}

// <T>: 어떤 데이터 타입이든 받을 수 있게 하는 제네릭. 쓰는 쪽에서 타입이 정해진다.
function Table<T>({ columns, rows, rowKey, emptyText = '데이터가 없습니다.' }: TableProps<T>) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.key} className={column.align === 'right' ? styles.right : undefined}>
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr>
            <td colSpan={columns.length} className={styles.empty}>
              {emptyText}
            </td>
          </tr>
        ) : (
          rows.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((column) => (
                <td key={column.key} className={column.align === 'right' ? styles.right : undefined}>
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  )
}

export default Table
