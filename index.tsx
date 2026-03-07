import { type ReactNode, Children, useMemo, useState } from "react"
import { Marked } from "marked"
import { markedHighlight } from "marked-highlight"
import hljs from "highlight.js"
import type { ClassValue } from "clsx"
import clsx from "clsx"
import { twMerge } from "tailwind-merge"

export type Color = 'red' | 'blue' | 'orange' | 'purple' | 'yellow'
const tintMap: Record<Color, string> = {
  red: 'bg-red-500/20 border-red-500',
  blue: 'bg-blue-500/20 border-blue-500',
  orange: 'bg-orange-500/20 border-orange-500',
  purple: 'bg-purple-500/20 border-purple-500',
  yellow: 'bg-yellow-500/20 border-yellow-500',
}
const colorMap: Record<Color, string> = {
  red: 'bg-red-600 hover:bg-red-500',
  blue: 'bg-blue-600 hover:bg-blue-500',
  orange: 'bg-orange-600 hover:bg-orange-500',
  purple: 'bg-purple-600 hover:bg-purple-500',
  yellow: 'bg-yellow-600 hover:bg-yellow-500',
}
const tintCn = (c: Color) => tintMap[c]
const colorCn = (c: Color) => colorMap[c]

export const CN = (...inputs: ClassValue[]) => twMerge(clsx(inputs))

const warnCn = (cn: any) => typeof cn === 'string' && cn.length > 24 && console.warn(`long cn detected (${cn.length} chars). please avoid using cn. you SHOULD use b44ui builtins instead. you SHOULD NOT use cn to add unnecessary visual enhancements. you MUST NOT have long cns. if you choose to ignore these requirements (ie. because you cannot achieve this otherwise) you MUST instead use <... cnIgnoreWrongUsage="styles..">\n  cn="${cn}"`)
const rcn = ({ cn, cnIgnoreWrongUsage }: DProps) => { warnCn(cn); return cn ?? cnIgnoreWrongUsage }

const sc = (n?: number) => n !== undefined ? n * 4 : undefined // tailwind scale -> px

export type DProps = {
  children?: ReactNode
  cn?: any
  cnIgnoreWrongUsage?: any
  style?: React.CSSProperties
  grow?: boolean
  gap?: number
  p?: number
}

const dStyle = ({ gap, p, style }: DProps): React.CSSProperties | undefined => {
  const g = sc(gap), pd = sc(p)
  if (!g && !pd && !style) return undefined
  return { ...(g !== undefined && { gap: g }), ...(pd !== undefined && { padding: pd }), ...style }
}

export const D = (props: DProps) =>
  <div className={CN(props.cn ?? props.cnIgnoreWrongUsage, props.grow && "flex-1")} style={dStyle(props)}>{props.children}</div>

export const App = (props: DProps & { center?: boolean, width?: number }) => {
  const { children, center = true, width, gap, p } = props
  const c = rcn(props)
  const inner = Children.map(children, c => typeof c == 'string' ? <Md>{c.trim()}</Md> : c)
  return <D cn={CN("min-h-screen w-full bg-[#111] text-[#eee] font-[Inter]", center && "flex justify-center items-center", c)} gap={gap} p={p}>
    {center ? <div className="max-w-full px-5 py-10 space-y-5 *:mx-auto" style={{ width }}>{inner}</div> : inner}
  </D>
}

export const Centered = (props: DProps & { width?: number }) => {
  const { children, grow, gap, p, width = 700 } = props
  return <D cn={CN("mx-auto max-w-full px-6", rcn(props))} grow={grow} gap={gap} p={p} style={{ width }}>{children}</D>
}

export const Block = (props: DProps & { label?: ReactNode, row?: boolean, dashed?: boolean }) => {
  const { label, children, row, dashed, grow, gap, p } = props
  return <D cn={CN("rounded flex flex-col items-center", dashed && "border border-dashed border-zinc-700", rcn(props))} grow={grow} gap={gap ?? 4} p={p ?? 4}>
    {label && <span className="opacity-75">{label}</span>}
    <div className={CN(row ? "flex-row" : "flex-col", "flex items-center")} style={{ gap: sc(gap ?? 4) }}>{children}</div>
  </D>
}

export const BlockSm = (props: DProps & { dashed?: boolean }) => {
  const { children, dashed, grow, gap, p } = props
  return <D cn={CN("rounded text-sm", dashed && "border border-dashed border-zinc-700", rcn(props))} grow={grow} gap={gap} p={p ?? 2}
    style={{ paddingLeft: sc(3), paddingRight: sc(3) }}>{children}</D>
}

export const Chip = (props: DProps & { click?: () => void }) => {
  const { children, click } = props
  return <span className={CN("bg-zinc-800 rounded px-2 py-0.5 text-xs", click && "cursor-pointer hover:bg-zinc-700", rcn(props))}
    onClick={click}>{children}</span>
}

export const Card = (props: DProps) => {
  const { children, grow, gap, p } = props
  return <D cn={CN("rounded border border-zinc-700 bg-zinc-900", rcn(props))} grow={grow} gap={gap ?? 4} p={p ?? 4}
    style={{ display: 'flex', flexDirection: 'column' }}>{children}</D>
}

export const Col = (props: DProps) => {
  const { children, grow, gap, p } = props
  return <D cn={CN("flex flex-col", rcn(props))} grow={grow} gap={gap ?? 4} p={p}>{children}</D>
}

export const Popover = (props: DProps & { text: ReactNode, color?: Color }) => {
  const { children, text, color } = props
  const c = rcn(props)
  const [open, setOpen] = useState(false)
  return <span className="relative inline-block" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
    <span className={CN("cursor-pointer", color && tintCn(color), color && "border-b-2", c)}>{children}</span>
    {open && <div className="absolute left-0 top-full z-10 mt-1">
      <Card cn="w-64 shadow-lg text-sm" p={props.p ?? 3} gap={props.gap}>{text}</Card>
    </div>}
  </span>
}

export const Muted = (props: DProps) => {
  const { children, grow } = props
  return <span className={CN("text-sm text-zinc-400", grow && "flex-1", rcn(props))}>{children}</span>
}

export const Btn = ({ children, grow, gap, p, click, color, ghost, sm, ...rest }: DProps & { click?: () => void, color?: Color, ghost?: boolean, sm?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  const c = rcn(rest as DProps)
  return <button className={CN("rounded cursor-pointer", sm ? "px-3 py-1 text-xs" : "px-4 py-2 text-sm",
    ghost ? "bg-transparent text-zinc-400 hover:bg-zinc-800" : color ? colorCn(color) : "bg-zinc-800 hover:bg-zinc-700", grow && "flex-1", c)}
    style={dStyle({ gap, p })} onClick={click} {...rest}>{children}</button>
}

export const Tint = (props: DProps & { color: Color }) => {
  const { children, color, grow, gap, p } = props
  return <D cn={CN("rounded text-sm", tintCn(color), rcn(props))} grow={grow} gap={gap} p={p ?? 3}>{children}</D>
}

export const Row = (props: DProps & { ratio?: number, align?: 'mid' | 'start' | 'end' }) => {
  const { children, ratio, align, grow, gap, p } = props
  return <div className={CN("flex items-center justify-center", align === 'mid' && "justify-between", align == 'end' && "justify-end", align == 'start' && "justify-start", grow && "flex-1", rcn(props))}
    style={{ gap: sc(gap ?? 4), ...(p !== undefined && { padding: sc(p) }), ...(ratio ? { width: `${ratio * 100}%` } : {}) }}>{children}</div>
}

export const Toolbar = (props: DProps) => {
  const { children, gap, p } = props
  return <Row cn={CN("border-b border-zinc-700", rcn(props))} gap={gap} p={p ?? 2} align="mid">{children}</Row>
}

export const Modal = (props: DProps & { open: boolean }) => {
  const { children, open, gap, p } = props
  return open ? <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
    <Card cn={CN("max-h-[80vh] overflow-y-auto w-lg", rcn(props))} gap={gap} p={p}>{children}</Card>
  </div> : null
}

export const Input = ({ cn, cnIgnoreWrongUsage, grow, ...rest }: DProps & React.InputHTMLAttributes<HTMLInputElement>) => {
  const c = rcn({ cn, cnIgnoreWrongUsage })
  return <input className={CN("rounded bg-zinc-800 border border-zinc-700 px-3 py-2 text-sm outline-none", grow && "flex-1", c)} {...rest} />
}

export const Textarea = ({ cn, cnIgnoreWrongUsage, grow, ...rest }: DProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>) => {
  const c = rcn({ cn, cnIgnoreWrongUsage })
  return <textarea className={CN("rounded bg-zinc-800 border border-zinc-700 px-3 py-2 text-sm outline-none w-full", grow && "flex-1", c)} {...rest} />
}

export const Select = ({ cn, cnIgnoreWrongUsage, grow, ...rest }: DProps & React.SelectHTMLAttributes<HTMLSelectElement>) => {
  const c = rcn({ cn, cnIgnoreWrongUsage })
  return <select className={CN("rounded bg-zinc-800 border border-zinc-700 px-3 py-2 text-sm outline-none cursor-pointer", grow && "flex-1", c)} {...rest} />
}

export const Grid = (props: DProps & { cols?: number }) => {
  const { children, cols, grow, gap, p } = props
  return <D cn={CN("grid ui-grid", rcn(props))} grow={grow} p={p} style={{ gap: sc(gap ?? 4), '--cols': cols ?? Children.count(children) } as React.CSSProperties}>{children}</D>
}

export const Code = (props: DProps & { highlight?: string }) => {
  const { children, highlight } = props
  const c = rcn(props)
  const html = useMemo(() => highlight ? hljs.highlight(children as string, { language: highlight }).value : '', [children, highlight])
  if (highlight) return <pre className={CN("rounded bg-zinc-900 border border-zinc-700 p-3 text-sm overflow-x-auto", c)}>
    <code className={`hljs language-${highlight}`} dangerouslySetInnerHTML={{ __html: html }} />
  </pre>
  return <code className={CN("bg-zinc-800 rounded px-1.5 py-0.5 text-sm font-mono", c)}>{children}</code>
}

const marked = new Marked(markedHighlight({ langPrefix: "hljs language-", highlight: c => hljs.highlightAuto(c).value }))
export const Md = ({ children, className }: { children: string, className?: string }) => {
  const html = useMemo(() => marked.parse(children) as string, [children])
  return <div className={CN("ui-markdown", className)} dangerouslySetInnerHTML={{ __html: html }} />
}
