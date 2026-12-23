import React, { useEffect } from 'react'
import { D, Label, type IconType, Props } from './lib'

// anchored dropdown. opens under the anchor rect, flips above when near the viewport bottom,
// clamps horizontally, closes on outside-click. used by the workspace pane menu + pickers.

export type MenuItem = {
  label?: string
  icon?: IconType
  muted?: boolean    // non-interactive section label
  hr?: boolean       // divider
  active?: boolean   // highlighted (current value)
  href?: string      // renders the row as a link (ctrl/cmd-clickable)
  onClick?: () => void
}

const Row = ({ item, onClose }: { item: MenuItem, onClose: () => void }) => {
  if (item.hr) return <D wd='100%' ht={1} background='var(--line)' m='3px 0' />
  if (item.muted) return <Label p='6px 10px 4px'>{item.label}</Label>
  const I = item.icon
  return <D as='button' role='menuitem' href={item.href} wd='100%' boxSizing='border-box' p='7px 10px' gap={8} fontSize={13} borderRadius={4} cursor='pointer' userSelect='none' whiteSpace='nowrap'
    style={{ display: 'flex', alignItems: 'center' }} background={item.active ? 'var(--tint)' : 'transparent'} color={item.active ? 'var(--accent)' : undefined}
    hover={{ background: 'var(--tint)' } as Props} click={() => { item.onClick?.(); onClose() }}>
    {I && <I className='b44-ico' aria-hidden />}{item.label}
  </D>
}

export const Menu = ({ anchor, items, onClose, minWidth = 200 }: {
  anchor: DOMRect, items: MenuItem[], onClose: () => void, minWidth?: number
}) => {
  const left = Math.max(8, Math.min(anchor.left, window.innerWidth - minWidth - 12))
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onClose])
  const up = anchor.bottom > window.innerHeight * 0.62
  const pos = up
    ? { bottom: window.innerHeight - anchor.top + 4, maxHt: Math.max(120, anchor.top - 16) }
    : { top: anchor.bottom + 4, maxHt: Math.max(120, window.innerHeight - anchor.bottom - 16) }
  return <D position='fixed' inset='0' zIndex={90} click={onClose}>
    <D position='fixed' left={left} {...pos} col gap={1} p={4} minWd={minWidth} overflow='auto' role='menu' borderRadius={8}
      background='var(--paper)' border='1px solid var(--line)' style={{ boxShadow: 'var(--shadow)' }}
      click={(e: any) => e.stopPropagation()}>
      {items.map((item, i) => <Row key={i} item={item} onClose={onClose} />)}
    </D>
  </D>
}
