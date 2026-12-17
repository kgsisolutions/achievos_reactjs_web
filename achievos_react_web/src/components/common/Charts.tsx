import { useState, type MouseEvent } from 'react'

/* ------------------------------------------------------------------
   Lightweight SVG charts (no dependencies)
------------------------------------------------------------------- */

export type Series = { name: string; color: string; values: number[]; dashed?: boolean }

function niceMax(value: number) {
  if (value <= 0) return 4
  const rough = value / 4
  const pow = 10 ** Math.floor(Math.log10(rough))
  const step = ([1, 2, 2.5, 5, 10].find((s) => s * pow >= rough) ?? 10) * pow
  return step * 4
}

function smoothPath(points: [number, number][]) {
  return points
    .map(([x, y], i) => {
      if (i === 0) return `M${x},${y}`
      const [px, py] = points[i - 1]
      const dx = (x - px) / 2
      return `C${px + dx},${py} ${x - dx},${y} ${x},${y}`
    })
    .join(' ')
}

type LineChartProps = {
  labels: string[]
  series: Series[]
  height?: number
  formatValue?: (v: number) => string
  ariaLabel: string
}

export function LineChart({ labels, series, height = 230, formatValue = (v) => String(v), ariaLabel }: LineChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const W = 640
  const H = height
  const pad = { l: 34, r: 10, t: 12, b: 26 }
  const n = labels.length
  const max = niceMax(Math.max(...series.flatMap((s) => s.values)))
  const x = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / Math.max(1, n - 1)
  const y = (v: number) => pad.t + (1 - v / max) * (H - pad.t - pad.b)
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(max * f))
  const every = Math.ceil(n / 7)

  const onMove = (e: MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width) * W
    const i = Math.round(((px - pad.l) / (W - pad.l - pad.r)) * (n - 1))
    setHover(Math.max(0, Math.min(n - 1, i)))
  }

  return (
    <div className="ui-chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="ui-chart__grid" />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" className="ui-chart__tick">
              {t}
            </text>
          </g>
        ))}
        {labels.map((l, i) =>
          i % every === 0 || i === n - 1 ? (
            <text key={l + i} x={x(i)} y={H - 6} textAnchor="middle" className="ui-chart__tick">
              {l}
            </text>
          ) : null,
        )}
        {series.map((s, si) => {
          const pts = s.values.map((v, i) => [x(i), y(v)] as [number, number])
          const line = smoothPath(pts)
          return (
            <g key={s.name}>
              {si === 0 && (
                <path d={`${line} L${x(n - 1)},${y(0)} L${x(0)},${y(0)} Z`} className="ui-chart__area" style={{ fill: s.color }} />
              )}
              <path d={line} className="ui-chart__line" style={{ stroke: s.color }} fill="none" strokeWidth={2.2} strokeDasharray={s.dashed ? '4 5' : undefined} strokeLinecap="round" />
            </g>
          )
        })}
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={H - pad.b} className="ui-chart__cursor" />
            {series.map((s) => (
              <circle key={s.name} cx={x(hover)} cy={y(s.values[hover])} r={4.5} className="ui-chart__dot" style={{ fill: s.color }} strokeWidth={2} />
            ))}
          </g>
        )}
      </svg>
      {hover !== null && (
        <div
          className="ui-chart__tooltip"
          style={{ left: `${(x(hover) / W) * 100}%`, transform: `translateX(${hover > n / 2 ? 'calc(-100% - 12px)' : '12px'})` }}
        >
          <strong>{labels[hover]}</strong>
          {series.map((s) => (
            <span key={s.name}>
              <i style={{ background: s.color }} /> {s.name}: <b>{formatValue(s.values[hover])}</b>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export function ChartLegend({ items }: { items: { label: string; color: string; dashed?: boolean; value?: string }[] }) {
  return (
    <div className="ui-legend">
      {items.map((it) => (
        <span key={it.label}>
          <i className={it.dashed ? 'is-dashed' : undefined} style={{ background: it.dashed ? undefined : it.color, borderColor: it.color }} />
          {it.label}
          {it.value && <b>{it.value}</b>}
        </span>
      ))}
    </div>
  )
}

type DonutProps = {
  data: { label: string; value: number; color: string }[]
  centerValue: string
  centerLabel: string
  size?: number
}

export function DonutChart({ data, centerValue, centerLabel, size = 168 }: DonutProps) {
  const [active, setActive] = useState<number | null>(null)
  const total = data.reduce((s, d) => s + d.value, 0) || 1
  const r = 42
  const C = 2 * Math.PI * r
  const segments = data.map((d, i) => ({
    ...d,
    len: (d.value / total) * C,
    offset: data.slice(0, i).reduce((sum, x) => sum + (x.value / total) * C, 0),
  }))
  const shown = active !== null ? data[active] : null

  return (
    <div className="ui-donut" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" role="img" aria-label={data.map((d) => `${d.label} ${d.value}`).join(', ')}>
        <circle cx="50" cy="50" r={r} fill="none" className="ui-donut__track" strokeWidth="11" />
        {segments.map((d, i) => (
          <circle
            key={d.label}
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={d.color}
            strokeWidth={active === i ? 13 : 11}
            strokeDasharray={`${Math.max(0, d.len - 1.2)} ${C}`}
            strokeDashoffset={-d.offset}
            transform="rotate(-90 50 50)"
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            style={{ transition: 'stroke-width .15s' }}
          />
        ))}
      </svg>
      <div className="ui-donut__center">
        <strong>{shown ? shown.value.toLocaleString('en-IN') : centerValue}</strong>
        <span>{shown ? shown.label : centerLabel}</span>
      </div>
    </div>
  )
}
