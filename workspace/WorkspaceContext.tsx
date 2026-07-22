// the workspace engine: split-tree state, drag-and-drop (dock / split / swap), edge-pull,
// hit-testing, resize. knows nothing about panel contents — the app passes a PaneRegistry.
// the registry MUST include an 'empty' def (EmptyPane is the standard one): splits and
// edge-pulls spawn 'empty' leaves.

import React, { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import {
  type Node, type LeafNode, type Dir, type Edge,
  makeLeaf, mapLeaves, mapNodes, removeNode, splitAt, appendPane, dockToEdge, findLeaf, nid,
} from './tree'
import type { PaneRegistry } from './types'

export type DragState = {
  id: string, title: string, x: number, y: number,
  target: { id: string, zone: Edge | 'center' } | null,
}

export type WorkspaceApi = {
  registry: PaneRegistry
  compact: boolean
  gap: number
  addPanel(kind: string): void
  changeKind(id: string, kind: string): void
  deletePane(id: string): void
  splitPane(id: string): void          // always along the pane's longest side
  resizeSplit(id: string, sizes: number[]): void
  drag: DragState | null
  paneEls: React.MutableRefObject<Record<string, HTMLElement | null>>
  didDrag: React.MutableRefObject<boolean>
  onHeaderMouseDown(e: React.MouseEvent, leaf: LeafNode): void
  startEdgePull(e: React.MouseEvent, edge: Edge): void
  workRef: React.MutableRefObject<HTMLDivElement | null>
}

const Ctx = createContext<WorkspaceApi | null>(null)
export const useWorkspace = () => {
  const v = useContext(Ctx)
  if (!v) throw new Error('useWorkspace must be used inside <WorkspaceProvider>')
  return v
}

export const WorkspaceProvider = ({ registry, compact = true, gap = 8, persist, children }: {
  registry: PaneRegistry, compact?: boolean, gap?: number, persist?: string,
  children: (tree: Node | null, api: WorkspaceApi) => ReactNode,
}) => {
  // persist: a localStorage key. the split-tree is plain JSON, so restore it on mount and save it
  // on every change (ids survive reload because makeLeaf/nid use random ids, not counters).
  const [tree, setTree] = useState<Node | null>(() => {
    if (!persist) return null
    try { const s = localStorage.getItem(persist); return s ? JSON.parse(s) as Node : null } catch { return null }
  })
  useEffect(() => {
    if (!persist) return
    if (tree) localStorage.setItem(persist, JSON.stringify(tree))
    else localStorage.removeItem(persist)
  }, [tree, persist])
  const [drag, setDrag] = useState<DragState | null>(null)
  const paneEls = useRef<Record<string, HTMLElement | null>>({})
  const workRef = useRef<HTMLDivElement | null>(null)
  const didDrag = useRef(false)

  const addPanel = (kind: string) => setTree(tr => appendPane(tr, makeLeaf(kind)))
  const changeKind = (id: string, kind: string) => setTree(tr => mapLeaves(tr, l => l.id == id ? { ...l, kind } : l))
  const deletePane = (id: string) => setTree(tr => removeNode(tr, id))
  const resizeSplit = (id: string, sizes: number[]) => setTree(tr => mapNodes(tr, n => n.id == id ? { ...n, sizes } : n))

  const splitPane = (id: string) => {
    const r = paneEls.current[id]?.getBoundingClientRect()
    const dir: Dir = r && r.height > r.width ? 'col' : 'row'
    setTree(tr => splitAt(tr, id, dir, makeLeaf('empty'), 'after'))
  }

  // hit testing: workspace edges win over panes so a drag can dock to the border
  const hitTest = (x: number, y: number, selfId: string): DragState['target'] => {
    const wr = workRef.current?.getBoundingClientRect()
    if (wr) {
      const m = 12
      if (x - wr.left < m) return { id: '__root', zone: 'left' }
      if (wr.right - x < m) return { id: '__root', zone: 'right' }
      if (y - wr.top < m) return { id: '__root', zone: 'top' }
      if (wr.bottom - y < m) return { id: '__root', zone: 'bottom' }
    }
    for (const [id, el] of Object.entries(paneEls.current)) {
      if (!el) continue
      const r = el.getBoundingClientRect()
      if (x < r.left || x > r.right || y < r.top || y > r.bottom) continue
      if (id == selfId) return { id, zone: 'center' }
      const rx = (x - r.left) / r.width, ry = (y - r.top) / r.height
      const zone = rx < 0.3 ? 'left' : rx > 0.7 ? 'right' : ry < 0.3 ? 'top' : ry > 0.7 ? 'bottom' : 'center'
      return { id, zone }
    }
    return null
  }

  const applyDrop = (dragId: string, target: NonNullable<DragState['target']>) => {
    setTree(tr => {
      if (!tr) return tr
      const dragged = findLeaf(tr, dragId)
      if (!dragged) return tr
      if (target.id == '__root') {
        const rest = removeNode(tr, dragId) ?? makeLeaf('empty') // backfill if it was the only pane
        return dockToEdge(rest, dragged, target.zone as Edge)
      }
      if (target.zone == 'center') { // swap
        const other = findLeaf(tr, target.id)
        if (!other) return tr
        return mapLeaves(tr, l => l.id == dragId ? { ...other } : l.id == target.id ? { ...dragged } : l) as Node
      }
      const rest = removeNode(tr, dragId)
      if (!rest) return tr
      const dir: Dir = target.zone == 'left' || target.zone == 'right' ? 'row' : 'col'
      const side = target.zone == 'left' || target.zone == 'top' ? 'before' : 'after'
      return splitAt(rest, target.id, dir, dragged, side)
    })
  }

  const onHeaderMouseDown = (e: React.MouseEvent, leaf: LeafNode) => {
    if (e.button != 0) return
    if ((e.target as HTMLElement).closest('[data-nodrag]')) return
    const sx = e.clientX, sy = e.clientY
    didDrag.current = false
    const title = registry[leaf.kind]?.title ?? leaf.kind
    const move = (ev: MouseEvent) => {
      if (!didDrag.current) {
        if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 5) return
        didDrag.current = true
        document.body.style.userSelect = 'none'
        document.body.style.cursor = 'grabbing'
      }
      setDrag({ id: leaf.id, title, x: ev.clientX, y: ev.clientY, target: hitTest(ev.clientX, ev.clientY, leaf.id) })
    }
    const up = (ev: MouseEvent) => {
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mouseup', up)
      if (!didDrag.current) return
      document.body.style.userSelect = ''
      document.body.style.cursor = ''
      const target = hitTest(ev.clientX, ev.clientY, leaf.id)
      if (target && target.id != leaf.id) applyDrop(leaf.id, target)
      setDrag(null)
      setTimeout(() => { didDrag.current = false }, 0)
    }
    document.addEventListener('mousemove', move)
    document.addEventListener('mouseup', up)
  }

  // pull inward from a workspace edge → grow a new empty pane against that edge.
  // a tiny pull (<8%) cancels; a short pull (<18%) snaps to a usable 22%
  const startEdgePull = (e: React.MouseEvent, edge: Edge) => {
    e.preventDefault()
    const rect = workRef.current?.getBoundingClientRect()
    if (!rect) return
    const row = edge == 'left' || edge == 'right'
    const before = edge == 'left' || edge == 'top'
    const leaf = makeLeaf('empty')
    const splitId = nid()
    const hadTree = !!tree
    setTree(tr => !tr ? leaf : ({
      type: 'split', id: splitId, dir: row ? 'row' : 'col',
      sizes: before ? [0.03, 0.97] : [0.97, 0.03],
      children: before ? [leaf, tr] : [tr, leaf],
    }) as Node)
    let f = 0.03
    document.body.style.cursor = row ? 'col-resize' : 'row-resize'
    document.body.style.userSelect = 'none'
    const move = (ev: MouseEvent) => {
      const total = row ? rect.width : rect.height
      const pos = row ? ev.clientX : ev.clientY
      f = edge == 'left' ? (pos - rect.left) / total
        : edge == 'right' ? (rect.right - pos) / total
        : edge == 'top' ? (pos - rect.top) / total
        : (rect.bottom - pos) / total
      f = Math.max(0.03, Math.min(0.85, f))
      setTree(tr => mapNodes(tr, n => n.id == splitId ? { ...n, sizes: before ? [f, 1 - f] : [1 - f, f] } : n))
    }
    const up = () => {
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mouseup', up)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      if (hadTree && f < 0.08) setTree(tr => removeNode(tr, leaf.id))
      else if (hadTree && f < 0.18) setTree(tr => mapNodes(tr, n => n.id == splitId ? { ...n, sizes: before ? [0.22, 0.78] : [0.78, 0.22] } : n))
    }
    document.addEventListener('mousemove', move)
    document.addEventListener('mouseup', up)
  }

  const api: WorkspaceApi = {
    registry, compact, gap,
    addPanel, changeKind, deletePane, splitPane, resizeSplit,
    drag, paneEls, didDrag, onHeaderMouseDown, startEdgePull, workRef,
  }

  return <Ctx.Provider value={api}>{children(tree, api)}</Ctx.Provider>
}
