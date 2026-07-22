import React, { useRef } from 'react'
import { D } from '../lib'
import type { Node, SplitNode } from './tree'
import { Splitter } from './Splitter'
import { Pane } from './Pane'

// recursive tree renderer: a split becomes a flex row/col of children separated by Splitters;
// a leaf becomes a Pane

const SplitView = ({ node }: { node: SplitNode }) => {
  const ref = useRef<HTMLDivElement>(null)
  const row = node.dir == 'row'
  return <D ref={ref} grow minWd={0} minHt={0} row={row} col={!row} gap={0}>
    {node.children.map((c, i) => <React.Fragment key={c.id}>
      {i > 0 && <Splitter row={row} node={node} index={i} containerRef={ref} />}
      <D minWd={0} minHt={0} row style={{ flex: `${node.sizes[i] * 1000} 1 0px` }}>
        <NodeView node={c} />
      </D>
    </React.Fragment>)}
  </D>
}

export const NodeView = ({ node }: { node: Node }) =>
  node.type == 'leaf' ? <Pane leaf={node} /> : <SplitView node={node} />
