import Icon from '../components/Icon.jsx'
import { LineChart, BarChart, DonutChart, Sparkline, ProgressRing } from '../components/Charts.jsx'
import { revenueByMonth, trafficByDay, salesByChannel, orders, activity } from '../data.js'
import StatusBadge from '../components/StatusBadge.jsx'
import { useCountUp, greeting } from '../hooks.js'

const stats = [
  { label: 'Total revenue', value: 84320, prefix: '$', change: 12.4, icon: 'dollar', color: 'var(--c1)', spark: [12, 15, 13, 18, 17, 21, 24] },
  { label: 'Orders', value: 1284, change: 8.1, icon: 'cart', color: 'var(--c2)', spark: [30, 28, 34, 33, 38, 41, 44] },
  { label: 'New customers', value: 312, change: -3.2, icon: 'users', color: 'var(--c3)', spark: [20, 22, 19, 18, 17, 18, 16] },
  { label: 'Conversion', value: 4.7, suffix: '%', decimals: 1, change: 1.6, icon: 'activity', color: 'var(--c4)', spark: [3.9, 4.1, 4.0, 4.3, 4.4, 4.5, 4.7] },
]

function StatCard({ s, index }) {
  const n = useCountUp(s.value)
  const shown = n.toLocaleString(undefined, { minimumFractionDigits: s.decimals || 0, maximumFractionDigits: s.decimals || 0 })
  return (
    <article className="card stat reveal" style={{ '--accent': s.color, '--i': index }}>
      <div className="stat-top">
        <span className="stat-icon"><Icon name={s.icon} /></span>
        <span className={`change ${s.change >= 0 ? 'up' : 'down'}`}>
          <Icon name={s.change >= 0 ? 'trendUp' : 'trendDown'} size={14} />
          {Math.abs(s.change)}%
        </span>
      </div>
      <p className="muted">{s.label}</p>
      <h2 className="stat-value">{s.prefix}{shown}{s.suffix}</h2>
      <Sparkline values={s.spark} color={s.color} />
    </article>
  )
}

export default function Overview() {
  const goal = Math.round(useCountUp(78, 1600))

  return (
    <>
      <section className="hero reveal" style={{ '--i': 0 }}>
        <div className="hero-glow" />
        <div className="hero-text">
          <span className="eyebrow"><span className="live-dot" /> Live · updated just now</span>
          <h1>{greeting()}, Alex 👋</h1>
          <p>Revenue is up <b>12.4%</b> this month. You’re on track to beat your best quarter ever.</p>
          <div className="hero-actions">
            <button className="btn btn-glow"><Icon name="download" size={16} /> Export report</button>
            <a href="#/orders" className="btn btn-glass">View orders <Icon name="chevronRight" size={16} /></a>
          </div>
        </div>
        <div className="hero-ring">
          <ProgressRing value={goal} color="#fff" label="Q4 goal" size={136} />
        </div>
      </section>

      <section className="stats-grid">
        {stats.map((s, i) => <StatCard key={s.label} s={s} index={i + 1} />)}
      </section>

      <section className="grid-2-1">
        <article className="card reveal" style={{ '--i': 5 }}>
          <header className="card-head">
            <div>
              <h3>Revenue vs expenses</h3>
              <p className="muted small">Monthly, 2026</p>
            </div>
            <span className="pill">+$218k net</span>
          </header>
          <LineChart
            data={revenueByMonth}
            series={[
              { key: 'revenue', label: 'Revenue', color: 'var(--c1)', color2: 'var(--c5)' },
              { key: 'expenses', label: 'Expenses', color: 'var(--c2)' },
            ]}
          />
        </article>
        <article className="card reveal" style={{ '--i': 6 }}>
          <header className="card-head">
            <div>
              <h3>Sales by channel</h3>
              <p className="muted small">Hover a segment</p>
            </div>
          </header>
          <DonutChart data={salesByChannel} />
        </article>
      </section>

      <section className="grid-1-2">
        <article className="card reveal" style={{ '--i': 7 }}>
          <header className="card-head">
            <div>
              <h3>Visitors this week</h3>
              <p className="muted small">Peak day highlighted</p>
            </div>
          </header>
          <BarChart data={trafficByDay} />
        </article>
        <article className="card reveal" style={{ '--i': 8 }}>
          <header className="card-head">
            <div>
              <h3>Recent orders</h3>
              <p className="muted small">Last 5 transactions</p>
            </div>
            <a href="#/orders" className="link">View all →</a>
          </header>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Order</th><th>Customer</th><th className="hide-sm">Product</th><th>Amount</th><th>Status</th></tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((o) => (
                  <tr key={o.id}>
                    <td className="mono">{o.id}</td>
                    <td>
                      <span className="cell-user"><span className="avatar xs">{o.customer[0]}</span>{o.customer}</span>
                    </td>
                    <td className="hide-sm muted">{o.product}</td>
                    <td><b>${o.amount}</b></td>
                    <td><StatusBadge status={o.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>

      <article className="card reveal" style={{ '--i': 9 }}>
        <header className="card-head"><h3>Activity</h3><span className="muted small">Today</span></header>
        <ul className="activity">
          {activity.map((a, i) => (
            <li key={i}>
              <span className="timeline-dot" />
              <span className="avatar sm">{a.who[0]}</span>
              <p><b>{a.who}</b> <span className="muted">{a.what}</span></p>
              <span className="muted small nowrap">{a.when}</span>
            </li>
          ))}
        </ul>
      </article>
    </>
  )
}
