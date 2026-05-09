import React, { useState, type CSSProperties, type ReactNode, type Ref } from "react"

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
    'display', 'gridTemplateColumns',
] as const

type Passthrough = typeof passthrough[number]

// props that are consumed by Core and must NOT be forwarded to the DOM
const consumed = new Set(['children', 'style', 'ref', 'contentEditable', 'click', 'hover', 'input', 'href', 'grow', 'row', 'col', 'align', 'textAlign'])

export type Props = {
    children?: ReactNode
    ref?: Ref<HTMLDivElement>
    contentEditable?: boolean
    click?: (e: MouseEvent) => void
    hover?: Partial<Record<Passthrough, string | number>>
    input?: (v: string) => void
    href?: string
    grow?: boolean
    row?: boolean
    col?: boolean
    align?: string
    [key: string]: unknown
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
        if (props.href) window.location.href = props.href
    }
    rest.onInput = (e: Event) => {
        if (props.input) props.input((e.currentTarget as HTMLElement).textContent ?? '')
    }
    rest.onMouseEnter = () => setIsHover(true)
    rest.onMouseLeave = () => setIsHover(false)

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
    }

    if (isHover && props.hover) Object.assign(style, props.hover)

    return <div style={style} {...rest}>{props.children as ReactNode}</div>
}