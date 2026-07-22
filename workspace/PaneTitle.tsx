import React, { useState } from 'react'
import { D, Props } from '../lib'
import { Menu, MenuItem } from '../Menu'
import { useWorkspace } from './WorkspaceContext'
import type { LeafNode } from './tree'

// the clickable pane title. opens a menu to change the panel type (from the registry), split
// it (longest side), or delete it. suppresses the click if the header was just dragged

export const PaneTitle = ({ leaf, compact }: { leaf: LeafNode, compact: boolean }) => {
  const ws = useWorkspace()
  const [menu, setMenu] = useState<DOMRect | null>(null)
  const title = ws.registry[leaf.kind].title
  const kinds = Object.keys(ws.registry).filter(k => k != 'empty')

  const items: MenuItem[] = [
    { label: 'change to', muted: true },
    ...kinds.map(k => ({ label: ws.registry[k].title, active: k == leaf.kind, onClick: () => ws.changeKind(leaf.id, k) })),
    { hr: true },
    { label: 'split', onClick: () => ws.splitPane(leaf.id) },
    { hr: true },
    { label: 'delete', onClick: () => ws.deletePane(leaf.id) },
  ]

  return <>
    <D row align='left mid' gap={6} p='2px 8px' m='0 -4px' cursor='pointer'
      userSelect='none' whiteSpace='nowrap' fontWeight={700} fontSize={compact ? 13 : 16}
      hover={{ background: '#333' } as Props}
      click={(e: any) => {
        if (ws.didDrag.current) return
        setMenu((e.currentTarget as HTMLElement).getBoundingClientRect())
      }}>
      {title}<D color='#777' fontSize={compact ? 9 : 10}>▾</D>
    </D>
    {menu && <Menu anchor={menu} items={items} onClose={() => setMenu(null)} />}
  </>
}
