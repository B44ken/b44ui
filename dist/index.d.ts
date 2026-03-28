import { type ReactNode } from 'react';
import type { ClassValue } from 'clsx';
export type Color = 'red' | 'blue' | 'orange' | 'purple' | 'yellow' | 'green';
export declare const CN: (...inputs: ClassValue[]) => string;
export type DProps = {
    children?: ReactNode;
    cn?: any;
    cnIgnoreWrongUsage?: any;
    style?: React.CSSProperties;
    grow?: boolean;
    gap?: number;
    p?: number;
    wd?: number;
    ht?: number;
    row?: boolean;
    col?: boolean;
    ratio?: number;
    align?: 'start' | 'mid' | 'center' | 'end';
};
type DivProps = DProps & React.HTMLAttributes<HTMLDivElement>;
type SpanProps = DProps & React.HTMLAttributes<HTMLSpanElement>;
type AppProps = DivProps & {
    center?: boolean;
    width?: number;
    htScreen?: boolean;
};
type InputState = [string, React.Dispatch<React.SetStateAction<string>>];
export declare const D: ({ children, cn, cnIgnoreWrongUsage, grow, gap, p, wd, ht, row, col, ratio, align, ...rest }: DivProps) => import("react/jsx-runtime").JSX.Element;
export declare const App: ({ children, center, width, htScreen, cn, cnIgnoreWrongUsage, gap, p, wd, ht, ...rest }: AppProps) => import("react/jsx-runtime").JSX.Element;
export declare const Centered: ({ width, ...rest }: DivProps & {
    width?: number;
}) => import("react/jsx-runtime").JSX.Element;
export declare const TabList: ({ gap, ...rest }: DivProps) => import("react/jsx-runtime").JSX.Element;
export declare const Tab: ({ title, active, click, cn, cnIgnoreWrongUsage, grow, gap, p, wd, ht, onClick, ...rest }: DProps & {
    title: ReactNode;
    active?: boolean;
    click?: () => void;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) => import("react/jsx-runtime").JSX.Element;
export declare const Block: ({ label, children, row, dashed, gap, p, ...rest }: DivProps & {
    label?: ReactNode;
    row?: boolean;
    dashed?: boolean;
}) => import("react/jsx-runtime").JSX.Element;
export declare const BlockSm: ({ dashed, gap, p, ...rest }: DivProps & {
    dashed?: boolean;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Chip: ({ children, click, cn, cnIgnoreWrongUsage, grow, gap, p, wd, ht, onClick, ...rest }: SpanProps & {
    click?: () => void;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Card: ({ row, col, gap, p, ...rest }: DivProps) => import("react/jsx-runtime").JSX.Element;
export declare const Popover: ({ children, text, color, cn, cnIgnoreWrongUsage, grow, gap, p, wd, ht, onMouseEnter, onMouseLeave, ...rest }: SpanProps & {
    text: ReactNode;
    color?: Color;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Muted: ({ children, cn, cnIgnoreWrongUsage, grow, gap, p, wd, ht, ...rest }: SpanProps) => import("react/jsx-runtime").JSX.Element;
export declare const A: ({ children, cn, cnIgnoreWrongUsage, grow, gap, p, wd, ht, click, href, onClick, onKeyDown, role, tabIndex, ...rest }: DProps & {
    click?: () => void;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) => import("react/jsx-runtime").JSX.Element;
export declare const Btn: ({ children, click, color, ghost, sm, cn, cnIgnoreWrongUsage, grow, gap, p, wd, ht, row, col, align, onClick, ...rest }: DProps & {
    click?: () => void;
    color?: Color;
    ghost?: boolean;
    sm?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) => import("react/jsx-runtime").JSX.Element;
export declare const Tint: ({ color, gap, p, ...rest }: DivProps & {
    color: Color;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Toolbar: ({ p, ...rest }: DivProps) => import("react/jsx-runtime").JSX.Element;
export declare const Modal: ({ children, open, cn, cnIgnoreWrongUsage, gap, p, wd, ht, ...rest }: DivProps & {
    open: boolean;
}) => import("react/jsx-runtime").JSX.Element | null;
export declare const Input: ({ state, cn, cnIgnoreWrongUsage, grow, gap, p, wd, ht, onChange, ...rest }: DProps & React.InputHTMLAttributes<HTMLInputElement> & {
    state?: InputState;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Textarea: ({ cn, cnIgnoreWrongUsage, ref, grow, gap, p, wd, ht, ...rest }: DProps & React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    ref?: React.RefObject<HTMLTextAreaElement | null>;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Select: ({ cn, cnIgnoreWrongUsage, grow, gap, p, wd, ht, ...rest }: DProps & React.SelectHTMLAttributes<HTMLSelectElement>) => import("react/jsx-runtime").JSX.Element;
export declare const Grid: ({ children, cols, gap, ...rest }: DivProps & {
    cols?: number;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Scroll: ({ grow, ...rest }: DivProps) => import("react/jsx-runtime").JSX.Element;
export declare const Hr: ({ vertical, color, cn, cnIgnoreWrongUsage, grow, gap, p, wd, ht, ...rest }: DProps & {
    vertical?: boolean;
    color?: Color | "gray";
} & React.HTMLAttributes<HTMLDivElement>) => import("react/jsx-runtime").JSX.Element;
export declare const Progress: ({ value, color, dot, cn, cnIgnoreWrongUsage, grow, gap, p, wd, ht, ...rest }: DProps & {
    value: number;
    color?: Color;
    dot?: boolean;
} & React.HTMLAttributes<HTMLDivElement>) => import("react/jsx-runtime").JSX.Element;
export declare const Dropzone: ({ children, onFiles, multiple, accept, click, cn, cnIgnoreWrongUsage, grow, gap, p, wd, ht, onClick, onDragOver, onDrop, ...rest }: DProps & {
    onFiles: (files: File[]) => void;
    multiple?: boolean;
    accept?: string;
    click?: () => void;
} & React.HTMLAttributes<HTMLDivElement>) => import("react/jsx-runtime").JSX.Element;
export declare const Code: ({ children, highlight, cn, cnIgnoreWrongUsage, grow, gap, p, wd, ht, ...rest }: DProps & {
    highlight?: string;
} & React.HTMLAttributes<HTMLElement>) => import("react/jsx-runtime").JSX.Element;
export declare const Md: ({ children, ...rest }: {
    children: string;
} & React.HTMLAttributes<HTMLDivElement>) => import("react/jsx-runtime").JSX.Element;
export {};
