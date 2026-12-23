import React from 'react'
import { D, Muted, Props } from '../lib'
import { useWorkspace, type DragState } from './WorkspaceContext'
import type { Edge } from './tree'

// floating workspace chrome: hamburger menu button, the four edge strips you pull inward to
// spawn a pane, the root-edge drop highlight, the drag ghost, and the empty-state prompt

export const Hamburger = ({ onOpen, title }: { onOpen: (rect: DOMRect) => void, title?: string }) =>
  <D position='fixed' left={12} bottom={12} zIndex={60} wd={30} ht={30} row align='center mid'
    cursor='pointer' userSelect='none' fontSize={15} color='var(--ink)' title={title}
    border='1px solid var(--line)' background='var(--paper)' hover={{ background: 'var(--tint)' } as Props}
    click={(e: any) => onOpen((e.currentTarget as HTMLElement).getBoundingClientRect())}>
    ≡
  </D>

export const EdgeStrip = ({ edge }: { edge: Edge }) => {
  const ws = useWorkspace()
  const row = edge == 'left' || edge == 'right'
  const pos: React.CSSProperties =
    edge == 'left' ? { left: -8, top: 0, bottom: 0, width: 12 }
    : edge == 'right' ? { right: -8, top: 0, bottom: 0, width: 12 }
    : edge == 'top' ? { top: -8, left: 0, right: 0, height: 12 }
    : { bottom: -8, left: 0, right: 0, height: 12 }
  return <D position='absolute' zIndex={20} borderRadius={2} background='transparent'
    cursor={row ? 'col-resize' : 'row-resize'} title='drag to pull out a new panel'
    hover={{ background: 'var(--accent)' } as Props} style={pos}
    onMouseDown={(e: React.MouseEvent) => ws.startEdgePull(e, edge)} />
}

export const RootDropHighlight = ({ zone }: { zone: Edge }) => {
  const pos: React.CSSProperties =
    zone == 'left' ? { left: 0, top: 0, bottom: 0, width: '22%' }
    : zone == 'right' ? { right: 0, top: 0, bottom: 0, width: '22%' }
    : zone == 'top' ? { left: 0, right: 0, top: 0, height: '22%' }
    : { left: 0, right: 0, bottom: 0, height: '22%' }
  return <D position='absolute' background='color-mix(in srgb, var(--accent) 22%, transparent)' border='1px solid var(--accent)'
    borderRadius={3} pointerEvents='none' zIndex={30} style={pos} />
}

export const DragGhost = ({ drag }: { drag: DragState }) =>
  <D position='fixed' zIndex={200} pointerEvents='none' left={drag.x + 12} top={drag.y + 12}
    background='var(--paper)' border='1px solid var(--line)' p='4px 12px' fontSize={13} opacity={0.92}>
    {drag.title}
  </D>

export const EmptyState = ({ onOpen }: { onOpen: (rect: DOMRect) => void }) =>
  <D grow row align='center mid'>
    <D col align='center mid' gap={8} p='40px 64px' cursor='pointer'
      border='1px dashed var(--dim)' hover={{ border: '1px dashed var(--accent)' } as Props}
      click={(e: any) => onOpen((e.currentTarget as HTMLElement).getBoundingClientRect())}>
      <D fontSize={28} color='var(--dim)' userSelect='none' lineHeight={1}>+</D>
      <Muted>add a panel</Muted>
    </D>
  </D>
