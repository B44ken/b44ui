import type { ReactNode } from 'react'
import type { LeafNode } from './tree'

export type PaneProps = { leaf: LeafNode }

// one entry per panel kind. the app passes a registry of these to <WorkspaceProvider>.
// Header renders right-aligned in the pane header — chips first, btns last
export type PaneDef = {
  title: string
  Body: (p: PaneProps) => ReactNode
  Header?: (p: PaneProps) => ReactNode
}

export type PaneRegistry = Record<string, PaneDef>
