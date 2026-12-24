import { useState, type ReactNode } from 'react'
import Pagination from './Pagination'

export type Column<T> = {
  key: string
  header: string
  render: (row: T) => ReactNode
  width?: string
  align?: 'left' | 'right' | 'center'
  /** Hide this column on narrow screens. */
  secondary?: boolean
}

type DataTableProps<T> = {
  columns: Column<T>[]
  rows: T[]
  rowKey: (row: T) => string
  pageSize?: number
  onRowClick?: (row: T) => void
  empty?: ReactNode
}

export default function DataTable<T>({ columns, rows, rowKey, pageSize = 8, onRowClick, empty }: DataTableProps<T>) {
  const [page, setPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(pageSize)
  const pageCount = Math.max(1, Math.ceil(rows.length / rowsPerPage))
  const current = Math.min(page, pageCount)
  const visible = rows.slice((current - 1) * rowsPerPage, current * rowsPerPage)

  const changeRowsPerPage = (next: number) => {
    setRowsPerPage(next)
    setPage(1)
  }

  return (
    <div className="ui-table-wrap">
      <div className="ui-table-scroll">
        <table className="ui-table">
          <thead>
            <tr>
              {columns.map((c) => (
                <th
                  key={c.key}
                  style={{ width: c.width, textAlign: c.align ?? 'left' }}
                  className={c.secondary ? 'is-secondary' : undefined}
                  scope="col"
                >
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr
                key={rowKey(row)}
                className={onRowClick ? 'is-clickable ui-table-row-highlight' : 'ui-table-row-highlight'}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                onKeyDown={
                  onRowClick
                    ? (e) => {
                        if (e.key === 'Enter') onRowClick(row)
                      }
                    : undefined
                }
                tabIndex={onRowClick ? 0 : 0}
              >
                {columns.map((c) => (
                  <td key={c.key} style={{ textAlign: c.align ?? 'left' }} className={c.secondary ? 'is-secondary' : undefined}>
                    {c.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <div className="ui-table-empty">{empty ?? 'No records found.'}</div>}
      </div>
      {rows.length > 0 && (
        <div className="ui-table-pagination">
          <label className="ui-table-pagination__size">
            <span>Rows per page</span>
            <select value={rowsPerPage} onChange={(event) => changeRowsPerPage(Number(event.target.value))}>
              {Array.from(new Set([rowsPerPage, 10, 25, 50, 100])).sort((a, b) => a - b).map((size) => <option key={size} value={size}>{size}</option>)}
            </select>
          </label>
          <Pagination page={current} pageCount={pageCount} total={rows.length} pageSize={rowsPerPage} onChange={setPage} />
        </div>
      )}
    </div>
  )
}
