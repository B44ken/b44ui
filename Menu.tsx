import React from 'react'
import { D, Props } from './lib'

// anchored dropdown. opens under the anchor rect, flips above when near the viewport bottom,
// clamps horizontally, closes on outside-click. used by the workspace pane menu + pickers.

export type MenuItem = {
  label?: string
  muted?: boolean    // non-interactive section label
  hr?: boolean       // divider
  active?: boolean   // highlighted (current value)
  href?: string      // renders the row as a link (ctrl/cmd-clickable)
  onClick?: () => void
}

const Row = ({ item, onClose }: { item: MenuItem, onClose: () => void }) => {
  if (item.hr) return <D wd='100%' ht={1} background='#444' m='3px 0' />
  if (item.muted) return <D p='4px 10px' fontSize={11} color='#777'>{item.label}</D>
  return <D href={item.href} p='5px 10px' fontSize={13} cursor='pointer' userSelect='none'
    background={item.active ? '#63a' : 'transparent'}
    hover={{ background: item.active ? '#63a' : '#333' } as Props}
    click={() => { item.onClick?.(); onClose() }}>
    {item.label}
  </D>
}

export const Menu = ({ anchor, items, onClose, minWidth = 170 }: {
  anchor: DOMRect, items: MenuItem[], onClose: () => void, minWidth?: number
}) => {
  const left = Math.max(8, Math.min(anchor.left, window.innerWidth - minWidth - 12))
  const up = anchor.bottom > window.innerHeight * 0.62
  const pos = up
    ? { bottom: window.innerHeight - anchor.top + 4, maxHt: Math.max(120, anchor.top - 16) }
    : { top: anchor.bottom + 4, maxHt: Math.max(120, window.innerHeight - anchor.bottom - 16) }
  return <D position='fixed' inset='0' zIndex={90} click={onClose}>
    <D position='fixed' left={left} {...pos} col gap={1} p={4} minWd={minWidth} overflow='auto'
      background='#222' border='1px solid #444'
      click={(e: any) => e.stopPropagation()}>
      {items.map((item, i) => <Row key={i} item={item} onClose={onClose} />)}
    </D>
  </D>
}
