// Hand-rolled SVG charts. They scale with their container via viewBox,
// animate in on mount, and show a tooltip on hover/tap.
import { useId, useState } from 'react'

const fmt = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : `${n}`)

function niceMax(v) {
  const p = 10 ** Math.floor(Math.log10(v))
  return Math.ceil(v / p) * p
}

// Smooth curve through points (Catmull-Rom converted to cubic Bézier).
function smoothPath(pts) {
  let d = `M${pts[0][0]},${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] || p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`
  }
  return d
}

export function LineChart({ data, series, height = 280 }) {
  const uid = useId().replace(/:/g, '')
  const [hover, setHover] = useState(null)
  const W = 640
  const H = height
  const pad = { t: 20, r: 16, b: 30, l: 44 }
  const innerW = W - pad.l - pad.r
  const innerH = H - pad.t - pad.b
  const max = niceMax(Math.max(...data.flatMap((d) => series.map((s) => d[s.key]))))
  const x = (i) => pad.l + (i / (data.length - 1)) * innerW
  const y = (v) => pad.t + innerH - (v / max) * innerH
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(max * t))

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width) * W
    const i = Math.round(((px - pad.l) / innerW) * (data.length - 1))
    setHover(Math.max(0, Math.min(data.length - 1, i)))
  }

  return (
    <div className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} onPointerMove={onMove} onPointerLeave={() => setHover(null)} role="img" aria-label="Line chart">
        <defs>
          {series.map((s) => (
            <g key={s.key}>
              <linearGradient id={`${uid}-fill-${s.key}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor={s.color} stopOpacity="0.35" />
                <stop offset="100%" stopColor={s.color} stopOpacity="0" />
              </linearGradient>
              <linearGradient id={`${uid}-stroke-${s.key}`} x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor={s.color2 || s.color} />
                <stop offset="100%" stopColor={s.color} />
              </linearGradient>
            </g>
          ))}
          <filter id={`${uid}-glow`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="grid-line" />
            <text x={pad.l - 10} y={y(t)} className="axis-label" textAnchor="end" dominantBaseline="middle">{fmt(t)}</text>
          </g>
        ))}
        {data.map((d, i) => (
          <text key={d.label} x={x(i)} y={H - 8} className={`axis-label ${hover === i ? 'axis-active' : ''}`} textAnchor="middle">{d.label}</text>
        ))}
        {series.map((s, si) => {
          const line = smoothPath(data.map((d, i) => [x(i), y(d[s.key])]))
          return (
            <g key={s.key}>
              <path className="area-in" style={{ animationDelay: `${0.4 + si * 0.2}s` }} d={`${line} L${x(data.length - 1)},${y(0)} L${x(0)},${y(0)} Z`} fill={`url(#${uid}-fill-${s.key})`} />
              <path
                className="draw-in"
                style={{ animationDelay: `${si * 0.2}s` }}
                pathLength="1"
                d={line}
                fill="none"
                stroke={`url(#${uid}-stroke-${s.key})`}
                strokeWidth="3"
                strokeLinecap="round"
                filter={`url(#${uid}-glow)`}
              />
            </g>
          )
        })}
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={pad.t + innerH} className="hover-line" />
            {series.map((s) => (
              <g key={s.key}>
                <circle cx={x(hover)} cy={y(data[hover][s.key])} r="10" fill={s.color} opacity="0.2" />
                <circle cx={x(hover)} cy={y(data[hover][s.key])} r="5" fill="var(--surface-solid)" stroke={s.color} strokeWidth="3" />
              </g>
            ))}
          </g>
        )}
      </svg>
      {hover !== null && (
        <div className={`tooltip ${hover > data.length * 0.7 ? 'left' : hover < data.length * 0.3 ? 'right' : ''}`} style={{ left: `${(x(hover) / W) * 100}%` }}>
          <strong>{data[hover].label} 2026</strong>
          {series.map((s) => (
            <span key={s.key}>
              <i style={{ background: s.color }} /> {s.label} <b>${data[hover][s.key].toLocaleString()}</b>
            </span>
          ))}
        </div>
      )}
      <div className="legend">
        {series.map((s) => (
          <span key={s.key}><i style={{ background: s.color, boxShadow: `0 0 10px ${s.color}` }} /> {s.label}</span>
        ))}
      </div>
    </div>
  )
}

export function BarChart({ data, from = 'var(--c2)', to = 'var(--c1)', height = 240 }) {
  const uid = useId().replace(/:/g, '')
  const [hover, setHover] = useState(null)
  const W = 400
  const H = height
  const pad = { t: 26, r: 8, b: 30, l: 8 }
  const innerW = W - pad.l - pad.r
  const innerH = H - pad.t - pad.b
  const max = niceMax(Math.max(...data.map((d) => d.value)))
  const best = Math.max(...data.map((d) => d.value))
  const slot = innerW / data.length
  const bw = slot * 0.5

  return (
    <div className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Bar chart">
        <defs>
          <linearGradient id={`${uid}-bar`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={to} />
          </linearGradient>
        </defs>
        {data.map((d, i) => {
          const h = (d.value / max) * innerH
          const bx = pad.l + i * slot + (slot - bw) / 2
          const on = hover === i || (hover === null && d.value === best)
          return (
            <g key={d.label} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
              <rect x={bx} y={pad.t} width={bw} height={innerH} rx="8" className="bar-track" />
              <rect
                className="bar-in"
                style={{ animationDelay: `${i * 0.06}s` }}
                x={bx} y={pad.t + innerH - h} width={bw} height={h} rx="8"
                fill={`url(#${uid}-bar)`}
                opacity={hover === null || hover === i ? 1 : 0.4}
              />
              <rect x={pad.l + i * slot} y={0} width={slot} height={H} fill="transparent" />
              <text x={bx + bw / 2} y={H - 8} className={`axis-label ${on ? 'axis-active' : ''}`} textAnchor="middle">{d.label}</text>
              {on && (
                <text x={bx + bw / 2} y={pad.t + innerH - h - 8} className="bar-value" textAnchor="middle">{fmt(d.value)}</text>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export function DonutChart({ data, size = 200 }) {
  const [hover, setHover] = useState(null)
  const total = data.reduce((a, d) => a + d.value, 0)
  const r = 72
  const c = 2 * Math.PI * r
  const gap = 6
  // Each segment starts where the previous one ended.
  const offsets = data.reduce((acc, d, i) => [...acc, i === 0 ? 0 : acc[i - 1] + (data[i - 1].value / total) * c], [])
  const active = hover !== null ? data[hover] : null

  return (
    <div className="donut">
      <svg viewBox="0 0 180 180" width={size} height={size} role="img" aria-label="Donut chart" className="donut-spin">
        <circle cx="90" cy="90" r={r} fill="none" className="donut-track" strokeWidth="16" />
        <g transform="rotate(-90 90 90)">
          {data.map((d, i) => {
            const len = (d.value / total) * c
            return (
              <circle
                key={d.label}
                cx="90" cy="90" r={r}
                fill="none"
                stroke={d.color}
                strokeWidth={hover === i ? 22 : 16}
                strokeLinecap="round"
                strokeDasharray={`${len - gap} ${c - len + gap}`}
                strokeDashoffset={-offsets[i] - gap / 2}
                onPointerEnter={() => setHover(i)}
                onPointerLeave={() => setHover(null)}
                style={{ transition: 'stroke-width .2s', filter: hover === i ? `drop-shadow(0 0 8px ${d.color})` : 'none' }}
              />
            )
          })}
        </g>
        <text x="90" y="88" textAnchor="middle" className="donut-value">{active ? `${active.value}%` : '$84k'}</text>
        <text x="90" y="108" textAnchor="middle" className="axis-label">{active ? active.label : 'Total sales'}</text>
      </svg>
      <ul className="donut-legend">
        {data.map((d, i) => (
          <li key={d.label} className={hover === i ? 'on' : ''} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
            <i style={{ background: d.color }} /> {d.label}
            <span className="legend-bar"><span style={{ width: `${d.value}%`, background: d.color }} /></span>
            <b>{d.value}%</b>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Sparkline({ values, color }) {
  const uid = useId().replace(/:/g, '')
  const max = Math.max(...values)
  const min = Math.min(...values)
  const pts = values.map((v, i) => [(i / (values.length - 1)) * 100, 36 - ((v - min) / (max - min || 1)) * 30 - 3])
  const line = smoothPath(pts)
  return (
    <svg viewBox="0 0 100 40" className="sparkline" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-sp`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L100,40 L0,40 Z`} fill={`url(#${uid}-sp)`} className="area-in" />
      <path d={line} pathLength="1" className="draw-in" fill="none" stroke={color} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function ProgressRing({ value, color = 'var(--c4)', size = 120, label }) {
  const r = 50
  const c = 2 * Math.PI * r
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className="ring" aria-label={`${value}% ${label}`}>
      <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="10" />
      <circle
        cx="60" cy="60" r={r} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)}
        transform="rotate(-90 60 60)" className="ring-fill" style={{ '--c': c }}
      />
      <text x="60" y="58" textAnchor="middle" className="ring-value">{value}%</text>
      <text x="60" y="76" textAnchor="middle" className="ring-label">{label}</text>
    </svg>
  )
}
