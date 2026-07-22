// pure split-tree model. a workspace is a tree of split nodes (row/col) with leaf panes at the
// edges. leaf `kind` is an app-defined string — the engine doesn't know what panels exist.
// every function here is pure: takes a tree, returns a new tree. no react.

export type Dir = 'row' | 'col'
export type Side = 'before' | 'after'
export type Edge = 'left' | 'right' | 'top' | 'bottom'

export type LeafNode = { type: 'leaf', id: string, kind: string }
export type SplitNode = { type: 'split', id: string, dir: Dir, sizes: number[], children: Node[] }
export type Node = LeafNode | SplitNode

export const nid = () => 'n' + Math.random().toString(36).slice(2, 8)   // random: ids survive persist/restore
export const makeLeaf = (kind: string): LeafNode => ({ type: 'leaf', id: nid(), kind })

export const mapLeaves = (node: Node | null, fn: (l: LeafNode) => LeafNode): Node | null => {
  if (!node) return node
  if (node.type == 'leaf') return fn(node)
  return { ...node, children: node.children.map(c => mapLeaves(c, fn) as Node) }
}

export const mapNodes = (node: Node | null, fn: (n: Node) => Node): Node | null => {
  if (!node) return node
  const m = fn(node)
  if (m.type == 'split') return { ...m, children: m.children.map(c => mapNodes(c, fn) as Node) }
  return m
}

export const findLeaf = (node: Node | null, id: string): LeafNode | null => {
  if (!node) return null
  if (node.type == 'leaf') return node.id == id ? node : null
  for (const c of node.children) { const r = findLeaf(c, id); if (r) return r }
  return null
}

// remove a node by id. collapses single-child splits and renormalizes sibling sizes
export const removeNode = (node: Node | null, id: string): Node | null => {
  if (!node || node.id == id) return null
  if (node.type == 'leaf') return node
  const kept: Node[] = [], sizes: number[] = []
  node.children.forEach((c, i) => {
    const r = removeNode(c, id)
    if (r) { kept.push(r); sizes.push(node.sizes[i]) }
  })
  if (kept.length == 0) return null
  if (kept.length == 1) return kept[0]
  const total = sizes.reduce((a, b) => a + b, 0)
  return { ...node, children: kept, sizes: sizes.map(s => s / total) }
}

// split the pane `targetId` along `dir`, inserting `newNode` on `side`. if the target already
// sits inside a split of the same direction the new node is spliced in beside it (sharing the
// target's space) instead of nesting a new split — keeps the tree flat
export const splitAt = (node: Node | null, targetId: string, dir: Dir, newNode: Node, side: Side): Node | null => {
  if (!node) return node
  if (node.id == targetId) {
    const kids = side == 'before' ? [newNode, node] : [node, newNode]
    return { type: 'split', id: nid(), dir, sizes: [0.5, 0.5], children: kids }
  }
  if (node.type == 'leaf') return node
  const idx = node.children.findIndex(c => c.id == targetId)
  if (idx >= 0 && node.dir == dir) {
    const children = [...node.children], sizes = [...node.sizes]
    const half = sizes[idx] / 2
    sizes[idx] = half
    const at = side == 'before' ? idx : idx + 1
    children.splice(at, 0, newNode)
    sizes.splice(at, 0, half)
    return { ...node, children, sizes }
  }
  return { ...node, children: node.children.map(c => splitAt(c, targetId, dir, newNode, side) as Node) }
}

// append a pane at the right edge (global "add a panel")
export const appendPane = (tree: Node | null, leaf: LeafNode): Node => {
  if (!tree) return leaf
  if (tree.type == 'split' && tree.dir == 'row') {
    const n = tree.children.length
    return { ...tree, children: [...tree.children, leaf], sizes: [...tree.sizes.map(s => s * n / (n + 1)), 1 / (n + 1)] }
  }
  return { type: 'split', id: nid(), dir: 'row', sizes: [0.62, 0.38], children: [tree, leaf] }
}

// dock `leaf` to a workspace edge as a new root-level split
export const dockToEdge = (rest: Node, leaf: Node, edge: Edge): SplitNode => {
  const dir: Dir = edge == 'left' || edge == 'right' ? 'row' : 'col'
  const before = edge == 'left' || edge == 'top'
  return { type: 'split', id: nid(), dir, sizes: before ? [0.28, 0.72] : [0.72, 0.28], children: before ? [leaf, rest] : [rest, leaf] }
}
