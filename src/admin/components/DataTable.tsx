import { useMemo, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react'

export interface TableColumn<T> {
  key: string
  header: string
  sortable?: boolean
  sortValue?: (row: T) => string | number
  render: (row: T) => ReactNode
  width?: string
  align?: 'left' | 'right'
}

interface DataTableProps<T extends { id: string }> {
  rows: T[]
  columns: Array<TableColumn<T>>
  loading?: boolean
  emptyTitle?: string
  emptyDescription?: string
  emptyAction?: ReactNode
  pageSize?: number
  getRowLabel?: (row: T) => string
}

export function DataTable<T extends { id: string }>({
  rows,
  columns,
  loading = false,
  emptyTitle = 'No records found',
  emptyDescription = 'Try clearing your search filters or create a new entry.',
  emptyAction,
  pageSize = 8,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [page, setPage] = useState(1)

  const sortedRows = useMemo(() => {
    if (!sortKey) return rows
    const col = columns.find((c) => c.key === sortKey)
    if (!col?.sortValue) return rows
    const extractor = col.sortValue
    return [...rows].sort((a, b) => {
      const va = extractor(a)
      const vb = extractor(b)
      const cmp =
        typeof va === 'number' && typeof vb === 'number'
          ? va - vb
          : String(va).localeCompare(String(vb))
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [rows, columns, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sortedRows.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pagedRows = useMemo(() => {
    const start = (safePage - 1) * pageSize
    return sortedRows.slice(start, start + pageSize)
  }, [sortedRows, safePage, pageSize])

  function handleSort(col: TableColumn<T>) {
    if (!col.sortable || !col.sortValue) return
    setPage(1)
    if (sortKey === col.key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(col.key)
      setSortDir('asc')
    }
  }

  if (loading) {
    return (
      <div className="admin-card admin-table-loading" role="status" aria-live="polite">
        <div className="admin-skeleton-row" />
        <div className="admin-skeleton-row" />
        <div className="admin-skeleton-row" />
      </div>
    )
  }

  if (rows.length === 0) {
    return (
      <div className="admin-card admin-empty" role="status">
        <h3>{emptyTitle}</h3>
        <p>{emptyDescription}</p>
        {emptyAction && <div className="admin-empty-actions">{emptyAction}</div>}
      </div>
    )
  }

  const startItem = (safePage - 1) * pageSize + 1
  const endItem = Math.min(safePage * pageSize, sortedRows.length)

  return (
    <div className="admin-card admin-table-card">
      <div className="admin-table-scroll">
        <table className="admin-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={col.width ? { width: col.width } : undefined}
                  className={col.align === 'right' ? 'is-right' : undefined}
                >
                  {col.sortable && col.sortValue ? (
                    <button
                      type="button"
                      className="admin-sort-btn"
                      onClick={() => handleSort(col)}
                    >
                      <span>{col.header}</span>
                      {sortKey === col.key ? (
                        sortDir === 'asc' ? (
                          <ArrowUp size={13} />
                        ) : (
                          <ArrowDown size={13} />
                        )
                      ) : (
                        <ArrowUpDown size={13} />
                      )}
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pagedRows.map((row) => (
              <tr key={row.id}>
                {columns.map((col) => (
                  <td key={col.key} className={col.align === 'right' ? 'is-right' : undefined}>
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="admin-pagination">
          <span className="admin-pagination-info">
            Showing {startItem}–{endItem} of {sortedRows.length}
          </span>
          <div className="admin-pagination-controls">
            <button
              type="button"
              className="admin-btn admin-btn--secondary admin-btn--sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage <= 1}
            >
              <ChevronLeft size={14} /> Prev
            </button>
            <span className="admin-pagination-page">
              Page {safePage} / {totalPages}
            </span>
            <button
              type="button"
              className="admin-btn admin-btn--secondary admin-btn--sm"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage >= totalPages}
            >
              Next <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
