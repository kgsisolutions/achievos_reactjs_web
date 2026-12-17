import { IconChevronLeft, IconChevronRight } from './Icons'

type PaginationProps = {
  page: number
  pageCount: number
  total: number
  pageSize: number
  onChange: (page: number) => void
}

export default function Pagination({ page, pageCount, total, pageSize, onChange }: PaginationProps) {
  if (total === 0) return null
  const from = (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  const pages: (number | 'gap')[] = []
  for (let p = 1; p <= pageCount; p++) {
    if (p === 1 || p === pageCount || Math.abs(p - page) <= 1) pages.push(p)
    else if (pages[pages.length - 1] !== 'gap') pages.push('gap')
  }

  return (
    <nav className="ui-pagination" aria-label="Pagination">
      <span className="ui-pagination__info">
        Showing <b>{from}</b>–<b>{to}</b> of <b>{total}</b>
      </span>
      <div className="ui-pagination__pages">
        <button type="button" onClick={() => onChange(page - 1)} disabled={page <= 1} aria-label="Previous page">
          <IconChevronLeft size={16} />
        </button>
        {pages.map((p, i) =>
          p === 'gap' ? (
            <span key={`gap-${i}`} className="ui-pagination__gap">…</span>
          ) : (
            <button
              type="button"
              key={p}
              className={p === page ? 'is-current' : undefined}
              aria-current={p === page ? 'page' : undefined}
              onClick={() => onChange(p)}
            >
              {p}
            </button>
          ),
        )}
        <button type="button" onClick={() => onChange(page + 1)} disabled={page >= pageCount} aria-label="Next page">
          <IconChevronRight size={16} />
        </button>
      </div>
    </nav>
  )
}
