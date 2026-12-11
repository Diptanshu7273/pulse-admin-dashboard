import { useMemo, useState } from 'react'
import Icon from '../components/Icon.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { orders } from '../data.js'

const PAGE_SIZE = 10
const FILTERS = ['All', 'Paid', 'Pending', 'Refunded', 'Failed']
const COLUMNS = [
  { key: 'id', label: 'Order' },
  { key: 'customer', label: 'Customer' },
  { key: 'product', label: 'Product', hideSm: true },
  { key: 'date', label: 'Date', hideSm: true },
  { key: 'amount', label: 'Amount' },
  { key: 'status', label: 'Status' },
]

export default function Orders() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [sort, setSort] = useState({ key: 'date', dir: 'desc' })
  const [page, setPage] = useState(1)

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = orders.filter(
      (o) =>
        (filter === 'All' || o.status === filter) &&
        (!q || o.id.includes(q) || o.customer.toLowerCase().includes(q) || o.product.toLowerCase().includes(q)),
    )
    const dir = sort.dir === 'asc' ? 1 : -1
    return [...filtered].sort((a, b) => (a[sort.key] > b[sort.key] ? dir : a[sort.key] < b[sort.key] ? -dir : 0))
  }, [query, filter, sort])

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  const toggleSort = (key) =>
    setSort((s) => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }))

  const exportCsv = () => {
    const header = COLUMNS.map((c) => c.label).join(',')
    const body = rows.map((r) => COLUMNS.map((c) => `"${r[c.key]}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([`${header}\n${body}`], { type: 'text/csv' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: 'orders.csv' })
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Orders</h1>
          <p className="muted">{rows.length} orders found</p>
        </div>
        <button className="btn btn-glow" onClick={exportCsv}><Icon name="download" size={16} /> Export CSV</button>
      </div>

      <article className="card reveal" style={{ '--i': 1 }}>
        <div className="toolbar">
          <label className="search">
            <Icon name="search" size={16} />
            <input
              placeholder="Search order, customer, product…"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1) }}
            />
          </label>
          <div className="chips" role="tablist">
            {FILTERS.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                className={`chip ${filter === f ? 'active' : ''}`}
                onClick={() => { setFilter(f); setPage(1) }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                {COLUMNS.map((c) => (
                  <th key={c.key} className={c.hideSm ? 'hide-sm' : ''}>
                    <button className="th-btn" onClick={() => toggleSort(c.key)}>
                      {c.label}
                      <Icon name="arrowUpDown" size={12} className={sort.key === c.key ? 'sorted' : 'unsorted'} />
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((o) => (
                <tr key={o.id}>
                  <td className="mono">{o.id}</td>
                  <td>{o.customer}</td>
                  <td className="hide-sm">{o.product}</td>
                  <td className="hide-sm muted">{o.date}</td>
                  <td>${o.amount}</td>
                  <td><StatusBadge status={o.status} /></td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr><td colSpan={COLUMNS.length} className="empty">No orders match your search.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <footer className="pagination">
          <span className="muted small">Page {current} of {pages}</span>
          <div>
            <button className="icon-btn" disabled={current === 1} onClick={() => setPage(current - 1)} aria-label="Previous page">
              <Icon name="chevronLeft" size={16} />
            </button>
            <button className="icon-btn" disabled={current === pages} onClick={() => setPage(current + 1)} aria-label="Next page">
              <Icon name="chevronRight" size={16} />
            </button>
          </div>
        </footer>
      </article>
    </>
  )
}
