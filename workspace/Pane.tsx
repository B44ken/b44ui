import React, { useEffect, useRef } from 'react'
import { D, Props } from '../lib'
import { useWorkspace } from './WorkspaceContext'
import type { LeafNode, Edge } from './tree'
import { PaneTitle } from './PaneTitle'

// a single leaf: header (draggable, title menu, panel actions, close ×) + the registry body.
// shows a purple drop-zone overlay while another pane is dragged over one of its edges

type Zone = Edge | 'center'

// geometry only — visual props live on the <D> below
const zonePos = (zone: Zone): React.CSSProperties => {
  if (zone == 'left') return { left: 4, top: 4, bottom: 4, width: '38%' }
  if (zone == 'right') return { right: 4, top: 4, bottom: 4, width: '38%' }
  if (zone == 'top') return { left: 4, right: 4, top: 4, height: '38%' }
  if (zone == 'bottom') return { left: 4, right: 4, bottom: 4, height: '38%' }
  return { inset: 4 }
}

export const Pane = ({ leaf }: { leaf: LeafNode }) => {
  const ws = useWorkspace()
  const def = ws.registry[leaf.kind]
  const elRef = useRef<HTMLDivElement>(null)
  const c = ws.compact

  useEffect(() => {
    ws.paneEls.current[leaf.id] = elRef.current
    return () => { delete ws.paneEls.current[leaf.id] }
  }, [leaf.id])

  const dropZone = ws.drag?.target?.id == leaf.id && ws.drag!.id != leaf.id
    ? ws.drag!.target!.zone as Zone : null

  return <D ref={elRef} grow minWd={0} minHt={0} col gap={0} position='relative' overflow='hidden' borderRadius={10}
    background='var(--paper)' border='1px solid var(--line)'
    opacity={ws.drag && ws.drag.id == leaf.id ? 0.45 : 1}
    {...{ 'data-screen-label': `pane: ${def.title}` }}>
    {/* header */}
    <D row align='left mid' gap={8} flexShrink={0} cursor='grab'
      p={c ? '3px 8px' : '4px 10px'} minHt={c ? 28 : 38} boxSizing='border-box'
      borderBottom='1px solid var(--line)' borderRadius={0}
      onMouseDown={(e: React.MouseEvent) => ws.onHeaderMouseDown(e, leaf)}>
      <PaneTitle leaf={leaf} compact={c} />
      <D grow />
      {/* actions: panel header first, close × last (btn-rightmost rule) */}
      <D row align='left mid' gap={8} {...{ 'data-nodrag': 'true' }}>
        {def.Header && <def.Header leaf={leaf} />}
        <D color='var(--dim)' cursor='pointer' fontSize={15} p='2px 4px' userSelect='none'
          hover={{ color: 'var(--ink)' } as Props} click={() => ws.deletePane(leaf.id)}>×</D>
      </D>
    </D>
    {/* body */}
    <D grow minHt={0} col><def.Body leaf={leaf} /></D>
    {dropZone && <D position='absolute' background='color-mix(in srgb, var(--accent) 22%, transparent)' border='1px solid var(--accent)'
      borderRadius={3} pointerEvents='none' zIndex={6} style={zonePos(dropZone)} />}
  </D>
}
