import React, { useState } from 'react'
import { D } from '../lib'
import { useWorkspace } from './WorkspaceContext'
import type { SplitNode } from './tree'

// draggable divider between two siblings in a SplitView. resizes the pair it sits between

export const Splitter = ({ row, node, index, containerRef }: {
  row: boolean, node: SplitNode, index: number, containerRef: React.RefObject<HTMLDivElement | null>
}) => {
  const ws = useWorkspace()
  const [hover, setHover] = useState(false)
  const [active, setActive] = useState(false)

  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault()
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const total = row ? rect.width : rect.height
    const start = row ? e.clientX : e.clientY
    const sizes0 = [...node.sizes]
    const minF = Math.min(0.45, 90 / total)
    setActive(true)
    document.body.style.cursor = row ? 'col-resize' : 'row-resize'
    document.body.style.userSelect = 'none'
    const move = (ev: MouseEvent) => {
      const d = ((row ? ev.clientX : ev.clientY) - start) / total
      let a = sizes0[index - 1] + d, b = sizes0[index] - d
      if (a < minF) { b -= minF - a; a = minF }
      if (b < minF) { a -= minF - b; b = minF }
      const ns = [...sizes0]
      ns[index - 1] = a; ns[index] = b
      ws.resizeSplit(node.id, ns)
    }
    const up = () => {
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mouseup', up)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      setActive(false)
    }
    document.addEventListener('mousemove', move)
    document.addEventListener('mouseup', up)
  }

  return <D flexShrink={0} alignSelf='stretch' row align='center mid'
    wd={row ? ws.gap : 'auto'} ht={row ? 'auto' : ws.gap}
    cursor={row ? 'col-resize' : 'row-resize'}
    onMouseDown={onMouseDown} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
    <D wd={row ? 2 : '100%'} ht={row ? '100%' : 2} borderRadius={2}
      background={hover || active ? 'var(--accent)' : 'transparent'} />
  </D>
}
