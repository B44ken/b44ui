import React, { useState } from 'react'
import { Core, type Props } from "./core"
export type { Props } from "./core"
import { useEffect, useRef, type ReactNode } from "react"
import Markdown from 'marked-react'
import { PrismLight as Prism } from 'react-syntax-highlighter'
import bash from 'react-syntax-highlighter/dist/esm/languages/prism/bash'
import c from 'react-syntax-highlighter/dist/esm/languages/prism/c'
import cpp from 'react-syntax-highlighter/dist/esm/languages/prism/cpp'
import css from 'react-syntax-highlighter/dist/esm/languages/prism/css'
import cssExtras from 'react-syntax-highlighter/dist/esm/languages/prism/css-extras'
import diff from 'react-syntax-highlighter/dist/esm/languages/prism/diff'
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript'
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json'
import jsx from 'react-syntax-highlighter/dist/esm/languages/prism/jsx'
import markdown from 'react-syntax-highlighter/dist/esm/languages/prism/markdown'
import markup from 'react-syntax-highlighter/dist/esm/languages/prism/markup'
import python from 'react-syntax-highlighter/dist/esm/languages/prism/python'
import toml from 'react-syntax-highlighter/dist/esm/languages/prism/toml'
import tsx from 'react-syntax-highlighter/dist/esm/languages/prism/tsx'
import typescript from 'react-syntax-highlighter/dist/esm/languages/prism/typescript'
import verilog from 'react-syntax-highlighter/dist/esm/languages/prism/verilog'
import vhdl from 'react-syntax-highlighter/dist/esm/languages/prism/vhdl'
import yaml from 'react-syntax-highlighter/dist/esm/languages/prism/yaml'
import oneDark from 'react-syntax-highlighter/dist/esm/styles/prism/one-dark'

import { theme } from './theme'

// only paint props animate — position/size/flex stay instant (no lag when dragging/resizing)
// `purple` tints text the accent color — for accent labels/flags.
export const D = ({ purple, ...props }: Props & { purple?: boolean }) => <Core transition='background .15s, border-color .15s, color .15s, opacity .15s' borderRadius={6} gap={8} {...(purple && { color: 'var(--accent)' })} {...props} />

export const A = (props: Props & { href: string }) => <D {...props} />

export const App = ({ children, ...props }: Props) => <>
  <style>{theme}</style>
  <D col wd='100%' p={32} gap={16} minHt='100vh' boxSizing='border-box' background='var(--bg)' color='var(--ink)' align='center mid'
    style={{ font: "14px/1.45 Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }} {...props}>{children}</D>
</>

export const Card = (props: Props) =>
  <D col border='1px solid var(--line)' background='var(--paper)' borderRadius={10} gap={16} p={16} {...props} />

const Icon = ({ icon: I }: { icon?: IconType }) => I ? <I className='b44-ico' aria-hidden /> : null
export type IconType = React.ComponentType<{ className?: string, 'aria-hidden'?: boolean }>

// `purple` is the one primary action in view; everything else stays an outline
export const Btn = ({ purple, sm, icon, children, ...props }: Props & { purple?: boolean, sm?: boolean, icon?: IconType }) =>
  <D as='button' row cursor='pointer' align='center mid' whiteSpace='nowrap' gap={6} boxSizing='border-box' fontWeight={500}
    p={sm ? '4px 10px' : '7px 12px'} fontSize={sm ? 12 : 13} userSelect='none'
    border={'1px solid ' + (purple ? 'var(--solid)' : 'var(--line)')}
    background={purple ? 'var(--solid)' : 'transparent'} color={purple ? 'var(--on-solid)' : 'var(--ink)'}
    hover={(purple ? { opacity: .88 } : { background: 'var(--tint)' }) as Props} {...props}><Icon icon={icon} />{children}</D>

export const IconBtn = ({ icon, label, ...props }: Props & { icon: IconType, label: string }) =>
  <D as='button' row align='center mid' wd={28} ht={28} p={0} flexShrink={0} cursor='pointer' color='var(--dim)' aria-label={label} title={label}
    hover={{ background: 'var(--tint)', color: 'var(--ink)' } as Props} {...props}><Icon icon={icon} /></D>

export const Chip = ({ purple, ...props }: Props & { purple?: boolean }) =>
  <D as={props.click ? 'button' : 'div'} row align='center mid' p='3px 10px' borderRadius={999} border='1px solid var(--line)'
    background={purple ? 'var(--tint)' : 'var(--paper)'} color={purple ? 'var(--accent)' : 'var(--ink)'} fontSize={12} whiteSpace='nowrap'
    {...((props.click || props.href) && { cursor: 'pointer', hover: { background: 'var(--tint)' } as Props })} {...props} />

export const Badge = ({ tone, ...props }: Props & { tone?: 'good' | 'bad' | 'accent' }) =>
  <D display='inline-flex' p='1px 7px' borderRadius={999} fontSize={11} fontWeight={500} whiteSpace='nowrap' background='var(--tint)'
    color={tone ? `var(--${tone})` : 'var(--dim)'} {...props} />

// all of prism is 200 kB. other languages show without colors until they are added here
Object.entries({ bash, c, cpp, css, cssExtras, diff, javascript, json, jsx, markdown, markup, python, toml, tsx, typescript, verilog, vhdl, yaml })
  .forEach(([name, language]) => Prism.registerLanguage(name, language))

// the default renderer goes through the whole theme again for every token
type Token = { type: string, value?: string | number, properties?: { className?: string[] }, children?: Token[] }
const token = (t: Token, i: number): ReactNode => t.type === 'text' ? t.value :
  <span key={i} style={Object.assign({}, ...(t.properties?.className ?? []).map(name => (oneDark as Record<string, object>)[name]))}>{t.children?.map(token)}</span>

export const Code = ({ lang, children, ...props }: Props & { lang: string }) =>
  <D overflow='auto' maxWd='100%' minWd={0} borderRadius={8} background='var(--code)' {...props}><Prism language={lang} style={oneDark} wrapLines={false} renderer={({ rows }) => (rows as Token[]).map(token)}
    customStyle={{ fontSize: 12.5, padding: 12, margin: 0, background: 'none' }} codeTagProps={{ style: { fontFamily: 'var(--mono)', background: 'none' } }}>{children as string}</Prism></D>

// ---- page structure: Page > Crumbs + Nav + (PageHeader, List, Grid...) ----

export type Crumb = { label: ReactNode, icon?: IconType, href?: string, click?: () => void }
export const Crumbs = ({ items }: { items: Crumb[] }) =>
  <D as='nav' row align='left mid' gap={2} flexWrap='wrap' aria-label='Breadcrumb'>
    {items.map((c, i) => <React.Fragment key={i}>
      {i > 0 && <D color='var(--dim)' p='0 2px' aria-hidden>›</D>}
      <D as={c.click ? 'button' : 'div'} href={c.href} row={!c.href} style={c.href ? { display: 'flex', alignItems: 'center' } : undefined} align='mid' gap={6} p='4px 8px' fontSize={13}
        fontWeight={i === items.length - 1 ? 600 : 400} aria-current={i === items.length - 1 ? 'page' : undefined}
        click={c.click} {...((c.click || c.href) && { cursor: 'pointer', hover: { background: 'var(--tint)' } as Props })}><Icon icon={c.icon} />{c.label}</D>
    </React.Fragment>)}
  </D>

export const Page = ({ crumbs, actions, nav, width, children, ...props }: Props & { crumbs?: Crumb[], actions?: ReactNode, nav?: ReactNode, width?: number }) =>
  <Card grow p={0} gap={0} minWd={0} overflow='hidden' {...props}>
    {crumbs && <D row align='left mid' minHt={46} p='5px 12px' boxSizing='border-box' flexShrink={0} borderRadius={0} borderBottom='1px solid var(--line)'>
      <Crumbs items={crumbs} /><D grow />{actions}
    </D>}
    <D className='b44-page' grow row gap={0} minWd={0}>
      {nav && <D as='nav' col gap={2} wd='17%' minWd={180} boxSizing='border-box' p='16px 8px' overflow='auto' flexShrink={0} borderRadius={0} background='var(--soft)' borderRight='1px solid var(--line)'>{nav}</D>}
      <D as='main' grow minWd={0} overflow='auto' p={24} borderRadius={0}><D col gap={16} maxWd={width ?? 'none'} m='0 auto'>{children}</D></D>
    </D>
  </Card>

export const Label = (props: Props) =>
  <D fontSize={11} fontWeight={600} letterSpacing='.07em' color='var(--dim)' style={{ textTransform: 'uppercase' }} {...props} />

export const NavItem = ({ active, icon, depth = 0, children, ...props }: Props & { active?: boolean, icon?: IconType, depth?: number }) =>
  <D as='button' wd='100%' boxSizing='border-box' gap={8} p={`6px 9px 6px ${9 + depth * 12}px`} fontSize={13} cursor='pointer' flexShrink={0}
    style={{ display: 'flex', alignItems: 'center', overflowWrap: 'anywhere' }} aria-current={active || undefined}
    background={active ? 'var(--tint)' : 'transparent'} color={active ? 'var(--accent)' : 'var(--ink)'}
    hover={{ background: 'var(--tint)' } as Props} {...props}><Icon icon={icon} />{children}</D>

export const PageHeader = ({ title, sub, children }: { title: ReactNode, sub?: ReactNode, children?: ReactNode }) =>
  <D as='header' row align='between mid' gap={16} flexWrap='wrap'>
    <D col gap={2} minWd={0}><H1>{title}</H1>{sub && <Muted>{sub}</Muted>}</D>
    {children && <D row align='mid'>{children}</D>}
  </D>

export const List = ({ head, children, ...props }: Props & { head?: [string, string] }) =>
  <D col gap={0} minWd={0} {...props}>
    {head && <D row align='between' p={8} borderRadius={0} borderBottom='1px solid var(--line)'>{head.map(h => <Label key={h}>{h}</Label>)}</D>}
    {children}
  </D>

// one line of a List. `actions` sits outside the clickable part, so buttons never nest
export const Row = ({ icon, iconColor, sub, meta, actions, active, click, href, children, ...props }: Props & {
  icon?: IconType, iconColor?: string, sub?: ReactNode, meta?: ReactNode, actions?: ReactNode, active?: boolean }) =>
  <D row align='mid' gap={0} borderRadius={0} borderBottom='1px solid var(--line)' background={active ? 'var(--tint)' : 'transparent'} color={active ? 'var(--accent)' : undefined}
    {...((click || href) && { hover: { background: 'var(--tint)' } as Props })} {...props}>
    <D as={click ? 'button' : 'div'} href={href} click={click} grow minWd={0} gap={10} p='8px' borderRadius={0} boxSizing='border-box' cursor={click || href ? 'pointer' : undefined}
      aria-pressed={click ? !!active : undefined} style={{ display: 'flex', alignItems: 'center', minHeight: 46 }}>
      {icon && <D display='flex' color={iconColor}><Icon icon={icon} /></D>}
      <D col grow gap={0} minWd={0} style={{ overflowWrap: 'anywhere' }}>{children}{sub && <Muted fontSize={12}>{sub}</Muted>}</D>
      {meta != null && <Muted fontSize={12}>{meta}</Muted>}
    </D>
    {actions && <D row align='mid' gap={4} p='0 6px'>{actions}</D>}
  </D>

export const Empty = ({ icon, title, children, ...props }: Props & { icon?: IconType, title: ReactNode }) =>
  <D col grow align='center mid' gap={10} p={32} textAlign='center' color='var(--dim)' {...props}>
    <Icon icon={icon} /><D color='var(--ink)' fontWeight={600}>{title}</D>{children}
  </D>

export const Alert = (props: Props) =>
  <D role='alert' p='8px 10px' fontSize={13} color='var(--bad)' border='1px solid var(--line)' style={{ overflowWrap: 'anywhere' }} {...props} />

export const Field = ({ label, children }: { label: ReactNode, children?: ReactNode }) =>
  <label style={{ display: 'grid', gap: 4, fontSize: 12, fontWeight: 550 }}>{label}{children}</label>

// pick one of a few. replaces rows of purple/not-purple Btns
export const Segmented = <T extends string>({ state: [x, set], options, ...props }: Props & { state: [T | undefined, (v: T) => void], options: readonly T[] }) =>
  <D row gap={2} p={2} alignSelf='flex-start' background='var(--soft)' border='1px solid var(--line)' borderRadius={8} {...props}>
    {options.map(o => <D as='button' key={o} p='4px 10px' fontSize={12} cursor='pointer' aria-pressed={x === o} click={() => set(o)}
      background={x === o ? 'var(--tint)' : 'transparent'} color={x === o ? 'var(--accent)' : 'var(--dim)'} hover={{ color: 'var(--ink)' } as Props}>{o}</D>)}
  </D>

export const MediaCard = ({ src, title, sub, ...props }: Props & { src: string, title: ReactNode, sub?: ReactNode }) =>
  <Card as={props.click ? 'button' : 'div'} p={0} gap={0} overflow='hidden' cursor='pointer' hover={{ border: '1px solid var(--accent)' } as Props} {...props}>
    <img src={src} alt='' loading='lazy' style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', display: 'block' }} />
    <D col gap={0} p='8px 10px'><D fontSize={13} fontWeight={550}>{title}</D>{sub && <Muted fontSize={12}>{sub}</Muted>}</D>
  </Card>

export const Dropzone = ({ onFiles, accept, multiple, dashed, ...props }:
  Props & { onFiles?: (f: File[]) => void, accept?: string, multiple?: boolean, dashed?: boolean }) => {
  const ref = useRef<HTMLInputElement>(null)
  const push = (l: FileList | null) => { if (l?.length) onFiles?.(Array.from(l)) }
  return <D cursor='pointer' border={dashed ? '1px dashed var(--dim)' : undefined}
    hover={dashed ? { border: '1px dashed var(--accent)' } : {}} click={() => ref.current?.click()} {...props}>
    <input ref={ref} type='file' hidden accept={accept} multiple={multiple} onChange={e => push(e.target.files)} />
    {props.children}
  </D>
}

export const Grid = ({ cols, ...props }: Props & { cols?: number }) =>
  <D display='grid' gridTemplateColumns={`repeat(${cols || 2}, 1fr)`} gap={16} {...props} />

export const Hr = ({ vertical: vert, ...props }: Props & { vertical?: boolean }) =>
  vert ? <D alignSelf='stretch' borderLeft='1px solid var(--line)' wd={1} {...props} />
    : <D wd='100%' borderTop='1px solid var(--line)' {...props} />

const style = ({ p, wd, minWd, maxWd, ht, grow, fontSize, fontFamily, background, color, ...rest }: Props) => ({
  rest, style: { padding: p, width: wd, minWidth: minWd, maxWidth: maxWd, height: ht, flex: grow ? 1 : undefined, fontSize, fontFamily, background, color } as React.CSSProperties })

// `lazy` commits on blur / Enter instead of every keystroke
export const Input = ({ state: [x, setX], lazy, ...props }: Props & { state: [string, (v: string) => void], placeholder?: string, lazy?: boolean }) => {
  const [draft, setDraft] = useState(x)
  useEffect(() => setDraft(x), [x])
  const { rest, style: css } = style(props)
  return <input className='b44-in' style={css} value={lazy ? draft : x} onChange={e => lazy ? setDraft(e.target.value) : setX(e.target.value)}
    {...(lazy && { onBlur: () => { if (draft !== x) setX(draft) }, onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === 'Enter') e.currentTarget.blur() } })}
    {...rest as object} />
}

const mdRenderer = {
  code: (code: ReactNode, lang: string | undefined) =>
    <Code key={String(code).slice(0, 32)} lang={lang || 'text'}>{code as string}</Code>,
}

export const Md = (props: Props) =>
  <D className='b44-md' minWd={0} overflow='auto' {...props}><Markdown renderer={mdRenderer}>{props.children as string}</Markdown></D>

// native <dialog>: escape, focus trap and top layer come free
export const Modal = ({ open, onClose, children, wd = 420, ...props }: Props & { open: boolean, onClose?: () => void }) => {
  const ref = useRef<HTMLDialogElement>(null), downOnBackdrop = useRef(false)
  useEffect(() => { if (open && !ref.current!.open) ref.current!.showModal() }, [open])
  if (!open) return null
  return <dialog ref={ref} className='b44-modal' style={{ width: wd as number, minWidth: props.minWd as number }}
    onCancel={e => { e.preventDefault(); onClose?.() }}
    onMouseDown={e => { downOnBackdrop.current = e.target === e.currentTarget }}
    onClick={e => { if (downOnBackdrop.current && e.target === e.currentTarget) onClose?.() }}>
    <D col gap={14}>{children}</D>
  </dialog>
}

export const Muted = ({ purple, ...props }: Props & { purple?: boolean }) =>
  <D color={purple ? 'var(--accent)' : 'var(--dim)'} fontSize={13} {...props} />

export const Popover = ({ text, ...props }: Props & { text: ReactNode }) =>
  <D position='relative' display='inline-flex' {...props}>
    {props.children}
    {props.hover && <D position='absolute' top='100%' left='0' zIndex={20} p='6px 0 0'>
      <Card p='8px 12px' maxWd='260px' fontSize={13}>{text}</Card>
    </D>}
  </D>

export const Progress = ({ dot, value, ht = 6 }: { ht?: number, value: number | boolean, dot?: number }) =>
  <D ht={ht} wd={dot ? ht : '100%'} borderRadius={ht} background='var(--tint)' overflow='hidden'>
    <D ht='100%' borderRadius={ht} background='var(--accent)'
      wd={`${Math.max(0, Math.min(1, Number(value))) * 100}%`} />
  </D>

// N panels separated by N-1 draggable dividers; each divider resizes the panel to its left and
// the last panel fills the remainder. `initial` is the width of the first panel(s) (a number sets
// the first; an array sets each); -1 means an even split. Panels never overflow the container —
// widths are clamped on every (re)measure, so the layout shrinks when the window does.
export const Resize = ({ children, initial = 0, min = 120, gap = 8 }: { children: ReactNode[], initial?: number | number[], min?: number, gap?: number }) => {
  const n = children.length
  const init = Array.isArray(initial) ? initial : [initial]
  const [raw, setRaw] = useState<number[]>(() => Array.from({ length: n - 1 }, (_, i) => init[i] ?? -1))
  const [drag, setDrag] = useState<number | null>(null)
  const [, force] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const BCR = ref.current?.getBoundingClientRect()

  // Re-measure (→ re-clamp) on container resize: keeps panels inside the container as the window
  // shrinks, and applies `initial` once mounted (ResizeObserver fires on observe).
  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(() => force(t => t + 1))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])

  const avail = BCR ? BCR.width - (n - 1) * gap : 0
  // Resolve -1 → even split, then clamp each panel >= min while reserving min for every panel to
  // its right (incl. the grow panel), so the widths always sum to <= the container.
  let widths = Array<number>(n - 1).fill(0)
  if (BCR) {
    let used = 0
    widths = raw.map((w, i) => {
      const want = w === -1 ? avail / n : w
      const c = Math.max(min, Math.min(want, avail - used - min * (n - 1 - i)))
      used += c
      return c
    })
  }
  const lastWd = BCR ? avail - widths.reduce((a, b) => a + b, 0) : 0

  const onMove = (ev: any) => {
    if (drag == null || !BCR) return
    const before = widths.slice(0, drag).reduce((a, b) => a + b, 0) + drag * gap
    setRaw(r => r.map((x, i) => i === drag ? ev.clientX - BCR.left - before : x))
  }

  return <D grow ref={ref} row ht='100%' gap={0} minWd={0} onPointerMove={onMove} onPointerUp={() => setDrag(null)}>
    {children.map((c, i) => <React.Fragment key={i}>
      {i > 0 && <D wd={gap} cursor='col-resize' onPointerDown={() => setDrag(i - 1)} />}
      <D wd={i < n - 1 ? widths[i] : lastWd} grow={!BCR && i === n - 1} display='grid' gridTemplateColumns='minmax(0, 1fr)' gridTemplateRows='minmax(0, 1fr)' transition='none'>{c}</D>
    </React.Fragment>)}
  </D>
}

export const Scroll = (props: Props) =>
  <D grow overflow='auto' minHt='0' {...props} />

export const Select = <T,>({ state: [x, setX], options, ...props }: Props & { options: Record<string, T>, state: [T, (v: T) => void] }) => {
  const { rest, style: css } = style(props)
  return <select className='b44-in' style={css} value={String(x)} onChange={e => { const entry = Object.entries(options).find(([, v]) => String(v) === e.target.value); if (entry) setX(entry[1] as T) }} {...rest as object}>
    {Object.entries(options).map(([k, v]) => <option key={k} value={String(v)}>{k}</option>)}
  </select>
}

export const Textarea = ({ state: [x, setX] = ['', () => { }], ...props }: Props & { state?: [string, (v: string) => void] }) => {
  const { rest, style: css } = style(props)
  return <textarea className='b44-in' style={{ resize: 'vertical', lineHeight: 1.6, ...css }} value={x} onChange={e => setX(e.target.value)} {...rest as object} />
}

export const H1 = (props: Props) => <D fontWeight={700} fontSize={26} letterSpacing='-.03em' lineHeight={1.2} role='heading' aria-level={1} {...props} />
export const H2 = (props: Props) => <D fontWeight={650} fontSize={17} letterSpacing='-.02em' role='heading' aria-level={2} {...props} />
export const H3 = (props: Props) => <D fontWeight={650} fontSize={15} letterSpacing='-.01em' role='heading' aria-level={3} {...props} />
export const H4 = (props: Props) => <D fontWeight={650} fontSize={14} role='heading' aria-level={4} {...props} />
