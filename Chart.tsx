// a small line chart in plain svg, no dependencies
import React, { useEffect, useRef, useState } from 'react'
import { D, Muted, type Props } from './lib'

export type Series = { label: string, points: [x: number, y: number][], color?: string, dot?: number }
const COLORS = ['var(--accent)', 'light-dark(#f47230, #e76624)', 'light-dark(#00b894, #00a888)']

// about n round numbers between a and b
const ticks = (a: number, b: number, n: number, whole?: boolean) => {
  const raw = (b - a) / n, p = 10 ** Math.floor(Math.log10(raw)), step = Math.max(whole ? 1 : 0, [1, 2, 2.5, 5, 10].find(k => k * p >= raw * .999 && (!whole || k * p % 1 === 0 || k * p < 1))! * p)
  return Array.from({ length: Math.floor((b - a) / step + 1e-9) + 2 }, (_, i) => (Math.ceil(a / step - 1e-9) + i) * step).filter(v => v <= b + step * 1e-9)
}

// up to 3 series on one axis. `marks` are dashed reference lines; hover reads out every series at the nearest x.
// `min`/`max` pin the y axis, `maxX` keeps charts side by side on the same x axis
export const Chart = ({ series, fmt = String, fmtX = String, min, max, maxX, marks = [], legend = series.length > 1, ht = 170, label, ...props }: Props & {
  series: Series[], fmt?: (v: number) => string, fmtX?: (v: number) => string, min?: number, max?: number, maxX?: number,
  marks?: { at: number, label: string }[], legend?: boolean, ht?: number, label?: string }) => {
  const box = useRef<HTMLDivElement>(null), [wd, setWd] = useState(0), [at, setAt] = useState<number | null>(null)
  useEffect(() => {
    const ro = new ResizeObserver(() => setWd(box.current?.clientWidth ?? 0))
    ro.observe(box.current!)
    return () => ro.disconnect()
  }, [])

  const xs = series.flatMap(s => s.points.map(p => p[0])), ys = [...series.flatMap(s => s.points.map(p => p[1])), ...marks.map(m => m.at)]
  const L = 42, R = marks.length ? 52 : 10, T = 8, B = 22
  let lo = min ?? Math.min(...ys), hi = max ?? Math.max(...ys)
  if (hi - lo < 1e-9) hi = lo + 1
  const pad = (hi - lo) * .08
  if (min == null) lo -= pad
  if (max == null) hi += pad
  const x0 = Math.min(...xs), x1 = Math.max(maxX ?? -Infinity, ...xs, x0 + 1e-9)
  const x = (v: number) => L + (v - x0) / (x1 - x0) * (wd - L - R), y = (v: number) => T + (hi - v) / (hi - lo) * (ht - T - B)
  const color = (i: number) => series[i]!.color ?? COLORS[i % COLORS.length]!
  const read = at == null ? [] : series.flatMap((s, i) => { const p = s.points.find(p => p[0] === at); return p ? [{ i, label: s.label, v: p[1] }] : [] })

  return <D col gap={6} minWd={0} position='relative' {...props}>
    {legend && <D row gap={16} flexWrap='wrap'>{series.map((s, i) => <D key={s.label} row align='left mid' gap={7}><D wd={14} ht={3} background={color(i)} /><Muted fontSize={12}>{s.label}</Muted></D>)}</D>}
    <div ref={box} style={{ minHeight: ht }}>
      {wd > 0 && xs.length > 0 && <svg width={wd} height={ht} role='img' aria-label={label} fontSize={11} fill='var(--dim)' style={{ display: 'block' }} onPointerLeave={() => setAt(null)}
        onPointerMove={e => { const px = e.clientX - e.currentTarget.getBoundingClientRect().left; setAt(xs.reduce((a, b) => Math.abs(x(b) - px) < Math.abs(x(a) - px) ? b : a)) }}>
        {ticks(lo, hi, 4).map(v => <g key={v}><line x1={L} x2={wd - R} y1={y(v)} y2={y(v)} stroke='var(--line)' /><text x={L - 7} y={y(v) + 4} textAnchor='end'>{fmt(v)}</text></g>)}
        {ticks(x0, x1, Math.max(2, Math.floor(wd / 90)), xs.every(Number.isInteger)).map(v => <text key={v} x={x(v)} y={ht - 4} textAnchor='middle'>{fmtX(v)}</text>)}
        {marks.map(m => <g key={m.label}><line x1={L} x2={wd - R} y1={y(m.at)} y2={y(m.at)} stroke='var(--dim)' strokeDasharray='4 4' /><text x={wd - R + 6} y={y(m.at) + 4}>{m.label}</text></g>)}
        {at != null && <line x1={x(at)} x2={x(at)} y1={T} y2={ht - B} stroke='var(--dim)' />}
        {series.map((s, i) => <g key={s.label}>
          <path d={s.points.map(([a, b], n) => `${n ? 'L' : 'M'}${x(a)} ${y(b)}`).join('')} fill='none' stroke={color(i)} strokeWidth={2} strokeLinejoin='round' />
          {s.points.length < wd / 12 && s.points.map(([a, b]) => <circle key={a} cx={x(a)} cy={y(b)} r={s.dot ?? 4} fill={color(i)} stroke='var(--paper)' strokeWidth={2} />)}
        </g>)}
      </svg>}
    </div>
    {at != null && read.length > 0 && <D col gap={2} position='absolute' bottom={ht - T} left={Math.max(0, Math.min(x(at) - 60, wd - 150))} p='6px 10px' background='var(--paper)' border='1px solid var(--line)' fontSize={12} zIndex={20} pointerEvents='none'
      transition='none' style={{ boxShadow: 'var(--shadow)' }}><Muted fontSize={12}>{fmtX(at)}</Muted>
      {read.map(r => <D key={r.i} row align='left mid' gap={7} whiteSpace='nowrap'><D wd={10} ht={3} background={color(r.i)} />{fmt(r.v)} <Muted fontSize={12}>{r.label}</Muted></D>)}</D>}
  </D>
}
