import React from 'react'
import { D, Chip, Muted } from '../lib'
import { useWorkspace } from './WorkspaceContext'
import type { PaneDef, PaneProps } from './types'

// the 'empty' panel kind: an inline chooser listing every kind in the registry. the engine
// spawns 'empty' leaves on split / edge-pull, so include this (or your own) in your registry:
//   const REGISTRY = { ...yourPanels, empty: EmptyPane }

const Body = ({ leaf }: PaneProps) => {
  const ws = useWorkspace()
  const kinds = Object.keys(ws.registry).filter(k => k != 'empty')
  return <D grow col align='center mid' gap={12} p={16} overflow='auto'>
    <Muted>choose a panel</Muted>
    <D row align='center mid' gap={8} maxWd={340} flexWrap='wrap'>
      {kinds.map(k => <Chip key={k} click={() => ws.changeKind(leaf.id, k)}>{ws.registry[k].title}</Chip>)}
    </D>
  </D>
}

export const EmptyPane: PaneDef = { title: 'new panel', Body }
