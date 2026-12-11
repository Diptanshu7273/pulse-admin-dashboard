import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { customers } from '../data.js'

export default function Customers() {
  const [query, setQuery] = useState('')
  const [onlyActive, setOnlyActive] = useState(false)

  const list = customers.filter(
    (c) =>
      (!onlyActive || c.active) &&
      (c.name.toLowerCase().includes(query.toLowerCase()) || c.city.toLowerCase().includes(query.toLowerCase())),
  )

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Customers</h1>
          <p className="muted">{list.length} of {customers.length} customers</p>
        </div>
      </div>

      <div className="toolbar">
        <label className="search">
          <Icon name="search" size={16} />
          <input placeholder="Search name or city…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <label className="switch">
          <input type="checkbox" checked={onlyActive} onChange={(e) => setOnlyActive(e.target.checked)} />
          <span className="track"><span className="thumb" /></span>
          Active only
        </label>
      </div>

      <section className="customer-grid">
        {list.map((c, i) => (
          <article className="card customer reveal" key={c.id} style={{ '--i': Math.min(i, 12) }}>
            <div className="customer-top">
              <span className="avatar lg" style={{ '--h': (c.id * 47) % 360 }}>{c.name.split(' ').map((n) => n[0]).join('')}</span>
              <span className={`dot ${c.active ? 'on' : ''}`} title={c.active ? 'Active' : 'Inactive'} />
            </div>
            <h3>{c.name}</h3>
            <p className="muted small ellipsis">{c.email}</p>
            <p className="muted small">{c.city}</p>
            <div className="customer-stats">
              <div><b>{c.orders}</b><span className="muted small">Orders</span></div>
              <div><b>${c.spent.toLocaleString()}</b><span className="muted small">Spent</span></div>
            </div>
          </article>
        ))}
        {list.length === 0 && <p className="muted empty">No customers found.</p>}
      </section>
    </>
  )
}
