import React from 'react'
import { Core, type Props } from "./core"
import { useEffect, useRef, type ReactNode } from "react"
import Markdown from 'marked-react'
import { Prism } from 'react-syntax-highlighter'

export const D = (props: Props) => <Core gap={8} {...props} />

export const A = (props: Props & { href: string }) => <D {...props} />

export const App = (props: Props) =>
  <D col wd='100vw' p={32} gap={16} minHt='100vh' background='#111' color='#eee' fontFamily='Inter, sans-serif' align='center mid' {...props}>{props.children}</D>

export const Card = (props: Props) =>
  <D col borderRadius={4} border='1px solid #333' background='#222' gap={16} p={16} {...props} />

export const Btn = ({ purple, sm, ...props }: Props & { purple?: boolean, sm?: boolean }) => {
  if (sm) props.gap = 6, props.p = '4px 12px', props.fontSize = 13
  else props.gap = 8, props.p = '8px 16px', props.fontSize = 14
  props.border = '1px solid ' + (purple ? '#63a' : '#444')
  props.background = purple ? '#63a' : '#333'
  props.hover = { background: purple ? '#74b' : '#444', border: '1px solid ' + (purple ? '#74b' : '#444') } as Props
  return <D row borderRadius={4} cursor='pointer' align='center mid' transition='background 0.15s, border-color 0.15s' {...props} />
}

export const Chip = ({ ...props }: Props) =>
  <D row align='center mid' p='4px 10px' borderRadius={999}
    border='1px solid #3f3f46' background='#222' fontSize={13}
    cursor='pointer' userSelect='none' transition='background 0.15s'
    hover={{ background: '#333' } as Props} {...props} />

export const Code = ({ lang, children }: Props & { lang: string }) =>
  <Prism language={lang}>{children as string}</Prism>

export const Dropzone = ({ onFiles, accept, multiple, dashed, ...props }:
  Props & { onFiles?: (f: File[]) => void, accept?: string, multiple?: boolean, dashed?: boolean }) => {
  const ref = useRef<HTMLInputElement>(null)
  const push = (l: FileList | null) => { if (l?.length) onFiles?.(Array.from(l)) }
  return <D cursor='pointer' transition='border-color 0.2s' border={dashed ? '2px dashed #3f3f46' : undefined} borderRadius={dashed ? 6 : undefined}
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

export const Input = ({ state: [x, setX], ...props }: Props & { state: [string, (v: string) => void] }) => {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { if (ref.current && document.activeElement != ref.current) ref.current.textContent = x }, [x])
  return <Core p='8px 12px' borderRadius={4} border='1px solid #333' background='#111' color='#eee' fontSize={14} outline='none' minHt='1em' {...props} ref={ref} contentEditable input={setX} />
}

export const Md = (props: Props) =>
  <D {...props}><Markdown>{props.children as string}</Markdown></D>

export const Modal = ({ open, onClose, bare, ...props }: Props & { open: boolean, onClose?: () => void, bare?: boolean }) =>
  open && <D position='fixed' inset='0' background={bare ? 'transparent' : '#0004'} zIndex={50} wd='100vw' ht='100%' row align='center mid' click={() => onClose?.()} {...(bare ? props : {})}>
    {bare ? props.children : <Card p='24px' {...props}>{props.children}</Card>}
  </D>

export const Muted = (props: Props) =>
  <D color='#71717a' fontSize={13} {...props} />

export const Popover = ({ text, ...props }: Props & { text: ReactNode }) =>
  <D position='relative' display='inline-flex' {...props}>
    {props.children}
    {props.hover && <D position='absolute' top='100%' left='0' zIndex={20} p='6px 0 0'>
      <Card p='8px 12px' maxWd='260px' fontSize={13}>{text}</Card>
    </D>}
  </D>

export const Progress = ({ dot, value, ht = 6 }: { ht?: number, value: number | boolean, dot?: number }) =>
  <D ht={ht} wd={dot ? ht : '100%'} borderRadius={ht} background='#222' overflow='hidden'>
    <D ht='100%' borderRadius={ht} background='#63a' transition='width 0.3s'
      wd={`${Math.max(0, Math.min(1, Number(value))) * 100}%`} />
  </D>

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
  <D p='6px 14px' borderRadius={4} cursor='pointer' fontSize={14}
    userSelect='none' transition='all 0.15s' click={click}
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