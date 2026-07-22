import React, { useState } from 'react'
import { Core, type Props } from "./core"
export type { Props } from "./core"
import { useEffect, useRef, type ReactNode } from "react"
import Markdown from 'marked-react'
import { Prism } from 'react-syntax-highlighter'
import oneDark from 'react-syntax-highlighter/dist/esm/styles/prism/one-dark'

// only paint props animate — position/size/flex stay instant (no lag when dragging/resizing)
// `purple` tints text the accent color (the one purple) — for accent labels/flags.
export const D = ({ purple, ...props }: Props & { purple?: boolean }) => <Core transition='background .15s, border-color .15s, color .15s, opacity .15s' borderRadius={4} gap={8} {...(purple && { color: '#63a' })} {...props} />

export const A = (props: Props & { href: string }) => <D {...props} />

export const App = (props: Props) =>
  <D col wd='100vw' p={32} gap={16} minHt='100vh' background='#111' color='#eee' fontFamily='Inter, sans-serif' align='center mid' {...props}>{props.children}</D>

export const Card = (props: Props) =>
  <D col border='1px solid #333' background='#222' gap={16} p={16} {...props} />

export const Btn = ({ purple, sm, ...props }: Props & { purple?: boolean, sm?: boolean }) => {
  if (sm) props.gap ??= 6, props.p ??= '4px 12px', props.fontSize ??= 13
  else props.gap ??= 8, props.p ??= '8px 16px', props.fontSize ??= 14
  props.border ??= '1px solid ' + (purple ? '#63a' : '#444')
  props.background ??= purple ? '#63a' : '#333'
  props.hover ??= { background: purple ? '#74b' : '#444', border: '1px solid ' + (purple ? '#74b' : '#444') } as Props
  return <D row cursor='pointer' align='center mid' {...props} />
}

export const Chip = ({ purple, ...props }: Props & { purple?: boolean }) =>
  <D row align='center mid' p='4px 10px' ht='1.8em' borderRadius={999}
    border={'1px solid ' + (purple ? '#63a' : '#3f3f46')}
    background={purple ? '#63a' : '#222'} fontSize={13}
    cursor='pointer' userSelect='none'
    hover={{ background: purple ? '#74b' : '#333' } as Props} {...props} />

export const Code = ({ lang, children, ...props }: Props & { lang: string }) =>
  <D overflow='auto' maxWd='100%' minWd={0} background='#282c34' {...props}><Prism language={lang} style={oneDark} customStyle={{ fontSize: 13, padding: 8, margin: 0 }}>{children as string}</Prism></D>

export const Dropzone = ({ onFiles, accept, multiple, dashed, ...props }:
  Props & { onFiles?: (f: File[]) => void, accept?: string, multiple?: boolean, dashed?: boolean }) => {
  const ref = useRef<HTMLInputElement>(null)
  const push = (l: FileList | null) => { if (l?.length) onFiles?.(Array.from(l)) }
  return <D cursor='pointer' border={dashed ? '2px dashed #3f3f46' : undefined}
    hover={dashed ? { border: '2px dashed #6633aa' } : {}} click={() => ref.current?.click()} {...props}>
    <input ref={ref} type='file' hidden accept={accept} multiple={multiple} onChange={e => push(e.target.files)} />
    {props.children}
  </D>
}

export const Grid = ({ cols, ...props }: Props & { cols?: number }) =>
  <D display='grid' gridTemplateColumns={`repeat(${cols || 2}, 1fr)`} gap={16} {...props} />

export const Hr = ({ vertical: vert, ...props }: Props & { vertical?: boolean }) =>
  vert ? <D alignSelf='stretch' borderLeft='1px solid #444' wd='1.5px' {...props} />
    : <D wd='100%' borderTop='1px solid #444' {...props} />

export const Input = ({ state: [x, setX], placeholder, lazy, ...props }: Props & { state: [string, (v: string) => void], placeholder?: string, lazy?: boolean }) => {
  const ref = useRef<HTMLDivElement>(null)
  const [focus, setFocus] = useState(false)
  const ghost = !focus && !x && !!placeholder // placeholder is rendered as muted content while unfocused & empty
  useEffect(() => { if (ref.current && document.activeElement != ref.current) ref.current.textContent = ghost ? placeholder! : x }, [x, ghost])
  return <Core ref={ref} contentEditable input={lazy ? undefined : setX} p={8} border='1px solid #333' outline='none' minHt='1em'
    color={ghost ? '#777' : undefined}
    onFocus={() => { if (ghost) ref.current!.textContent = ''; setFocus(true) }}
    onBlur={() => { setFocus(false); if (lazy) setX(ref.current!.textContent ?? '') }}
    {...(lazy && { onKeyDown: (e: any) => e.key == 'Enter' && (e.preventDefault(), e.currentTarget.blur()) })}
    {...props} />
}

const mdRenderer = {
  code: (code: ReactNode, lang: string | undefined) =>
    <Code key={String(code).slice(0, 32)} lang={lang || 'text'}>{code as string}</Code>,
}

export const Md = (props: Props) =>
  <D minWd={0} overflow='auto' {...props}><Markdown renderer={mdRenderer}>{props.children as string}</Markdown></D>

export const Modal = ({ open, onClose, bare, ...props }: Props & { open: boolean, onClose?: () => void, bare?: boolean }) => {
  const downOnBackdrop = useRef(false)
  return open && <D position='fixed' inset='0' background={bare ? 'transparent' : '#0004'} zIndex={50} wd='100vw' ht='100%' row align='center mid'
    onMouseDown={(e: MouseEvent) => downOnBackdrop.current = e.target === e.currentTarget}
    click={(e: MouseEvent) => { if (downOnBackdrop.current && e.target === e.currentTarget) onClose?.() }}
    {...(bare ? props : {})}>
    {bare ? props.children : <Card p='24px' minWd={400} {...props}>{props.children}</Card>}
  </D>
}

export const Muted = ({ purple, ...props }: Props & { purple?: boolean }) =>
  <D color={purple ? '#63a' : '#777'} fontSize={13} {...props} />

export const Popover = ({ text, ...props }: Props & { text: ReactNode }) =>
  <D position='relative' display='inline-flex' {...props}>
    {props.children}
    {props.hover && <D position='absolute' top='100%' left='0' zIndex={20} p='6px 0 0'>
      <Card p='8px 12px' maxWd='260px' fontSize={13}>{text}</Card>
    </D>}
  </D>

export const Progress = ({ dot, value, ht = 6 }: { ht?: number, value: number | boolean, dot?: number }) =>
  <D ht={ht} wd={dot ? ht : '100%'} borderRadius={ht} background='#222' overflow='hidden'>
    <D ht='100%' borderRadius={ht} background='#63a'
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

export const Select = <T,>({ state: [x, setX], options, ...props }: Props & { options: Record<string, T>, state: [T, (v: T) => void] }) =>
  <select value={String(x)} onChange={e => { const entry = Object.entries(options).find(([, v]) => String(v) === e.target.value); if (entry) setX(entry[1] as T) }} style={{
    background: '#111', color: '#eee', border: '1px solid #333',
    borderRadius: 4, padding: '6px 10px', fontSize: 14, outline: 'none', cursor: 'pointer',
  }}>
    {Object.entries(options).map(([k, v]) => <option key={k} value={String(v)}>{k}</option>)}
  </select>

export const Tab = ({ active, click, ...props }: Props & { active?: boolean, click?: () => void }) =>
  <D p='6px 14px' cursor='pointer' fontSize={14}
    userSelect='none' click={click}
    background={active ? '#222' : 'transparent'}
    border={active ? '1px solid #333' : '1px solid transparent'}
    hover={!active ? { background: '#111' } as Props : undefined}
    {...props} />

export const Tabs = ({ state: [active, setActive], list, ...props }: Props & {
  state: [string, (v: string) => void], list: string[]
}) =>
  <D row gap={4} p='4px' border='1px solid #222' {...props}>
    {list.map(t => <Btn key={t} purple={active == t} click={() => setActive(t)}>{t}</Btn>)}
  </D>

export const Textarea = ({ state: [x, setX] = ['', () => { }], ...props }: Props & { state?: [string, (v: string) => void] }) =>
  <textarea value={x} onChange={e => setX(e.target.value)}
    style={{
      background: '#111', color: '#eee', border: '1px solid #333',
      borderRadius: 4, padding: '8px 12px', fontSize: 14, outline: 'none',
      resize: 'vertical', fontFamily: 'inherit', lineHeight: 1.6
    }} />

export const H1 = (props: Props) => <D fontWeight={800} fontSize={32} {...props} />
export const H2 = (props: Props) => <D fontWeight={800} fontSize={24} {...props} />
export const H3 = (props: Props) => <D fontWeight={700} fontSize={20} {...props} />
export const H4 = (props: Props) => <D fontWeight={700} fontSize={18} {...props} />
export const H5 = (props: Props) => <D fontWeight={700} fontSize={16} {...props} />
export const H6 = (props: Props) => <D fontWeight={700} fontSize={14} {...props} />
