import React, { useState, CSSProperties, ReactNode, Ref } from 'react'

export type Color = 'purple'

const units = {
    p: 'padding', m: 'margin', wd: 'width', ht: 'height',
    minHt: 'minHeight', maxHt: 'maxHeight', minWd: 'minWidth', maxWd: 'maxWidth'
} as const

const passthrough = [
    'font', 'fontSize', 'fontFamily', 'fontWeight', 'lineHeight',
    'border', 'borderLeft', 'borderTop', 'borderRadius',
    'background', 'color', 'opacity',
    'gap', 'cursor', 'overflow', 'overflowX', 'overflowY',
    'transition', 'userSelect', 'resize',
    'position', 'inset', 'top', 'bottom', 'left', 'right', 'zIndex',
    'alignSelf', 'flex', 'flexDirection', 'outline',
    'display', 'gridTemplateColumns', 'gridTemplateRows', 'pointerEvents',
    'whiteSpace', 'textAlign', 'flexShrink', 'flexWrap', 'boxSizing',
    'borderBottom', 'borderRight', 'transform', 'transformOrigin',
    'aspectRatio', 'alignContent', 'textOverflow',
    'letterSpacing', 'textWrap', 'alignItems', 'justifyContent', 'marginTop', 'marginBottom'
] as const
type Passthrough = typeof passthrough[number]

const consumed = new Set(['children', 'style', 'click', 'hover', 'input', 'href', 'grow', 'row', 'col', 'align', 'as'])

export type Props = {
    children?: ReactNode
    ref?: Ref<HTMLDivElement>
    contentEditable?: boolean
    click?: (e: MouseEvent) => void
    hover?: Partial<Record<Passthrough, string | number>>
    input?: (v: string) => void
    href?: string
    as?: 'div' | 'button' | 'nav' | 'main' | 'header' | 'span'
    grow?: boolean
    row?: boolean
    col?: boolean
    align?: string
    [key: string]: unknown,
} & { [u in keyof typeof units]?: string | number }
    & { [p in Passthrough]?: string | number }

const maybePx = (v: string | number) => typeof v == 'number' ? `${v}px` : v

export const Core = (props: Props) => {
    const [isHover, setIsHover] = useState(false)

    const style: CSSProperties = { ...(props.style as CSSProperties ?? {}) }
    const rest: Record<string, unknown> = {}

    if (props.contentEditable) rest.suppressContentEditableWarning = true

    rest.onClick = (e: MouseEvent) => {
        if (props.click) props.click(e)
    }
    rest.onInput = (e: Event) => {
        if (props.input) props.input((e.currentTarget as HTMLElement).textContent ?? '')
    }

    if (props.hover) {
      rest.onMouseEnter = () => setIsHover(true)
      rest.onMouseLeave = () => setIsHover(false)
    }

    for (const key in props) {
        if (consumed.has(key)) continue
        const keyu = key as keyof typeof units
        const keyp = key as Passthrough
        if (keyu in units) style[units[keyu]] = maybePx(props[keyu] as string | number)
        else if (passthrough.includes(keyp)) style[keyp as keyof CSSProperties] = props[keyp] as never
        else rest[key] = props[key]
    }

    if (props.grow) style.flex = 1, style.minHeight = 0
    if (props.row) style.display = 'flex', style.flexDirection = 'row'
    if (props.col) style.display = 'flex', style.flexDirection = 'column'

    for (const word of (props.align ?? '').split(' ')) {
        if (word === 'between') style.justifyContent = 'space-between'
        const x = props.row ? 'justifyContent' : 'alignItems', y = props.row ? 'alignItems' : 'justifyContent'
        if (word === 'left') style[x] = 'flex-start'
        if (word === 'center') style[x] = 'center'
        if (word === 'right') style[x] = 'flex-end'
        if (word === 'top') style[y] = 'flex-start'
        if (word === 'mid') style[y] = 'center'
        if (word === 'bot') style[y] = 'flex-end'
        if (word === 'base') style.alignItems = 'baseline'
    }

    if (isHover && props.hover) Object.assign(style, props.hover)

    if (props.href) {   // real <a>: ctrl/cmd/middle-click open a new tab; plain click still navigates
        if (style.display == null) style.display = 'block'
        if (style.color == null) style.color = 'inherit'
        if (style.textDecoration == null) style.textDecoration = 'none'
        return <a href={props.href} style={style} {...rest}>{props.children as ReactNode}</a>
    }
    const Tag = (props.as ?? 'div') as 'div'
    if (props.as === 'button') rest.type ??= 'button', rest.className = `b44 ${rest.className ?? ''}`
    return <Tag style={style} {...rest}>{props.children as ReactNode}</Tag>
}
