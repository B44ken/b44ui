import { type ReactNode } from "react";
import type { ClassValue } from "clsx";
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
};
export declare const D: (props: DProps) => import("react/jsx-runtime").JSX.Element;
export declare const App: (props: DProps & {
    center?: boolean;
    width?: number;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Centered: (props: DProps & {
    width?: number;
}) => import("react/jsx-runtime").JSX.Element;
export declare const TabList: (props: DProps) => import("react/jsx-runtime").JSX.Element;
export declare const Tab: ({ title, active, click, grow, gap, p, ...rest }: DProps & {
    title: ReactNode;
    active?: boolean;
    click?: () => void;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) => import("react/jsx-runtime").JSX.Element;
export declare const Block: (props: DProps & {
    label?: ReactNode;
    row?: boolean;
    dashed?: boolean;
}) => import("react/jsx-runtime").JSX.Element;
export declare const BlockSm: (props: DProps & {
    dashed?: boolean;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Chip: (props: DProps & {
    click?: () => void;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Card: (props: DProps) => import("react/jsx-runtime").JSX.Element;
export declare const Col: (props: DProps & {
    align?: "start" | "center" | "end";
}) => import("react/jsx-runtime").JSX.Element;
export declare const Popover: (props: DProps & {
    text: ReactNode;
    color?: Color;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Muted: (props: DProps) => import("react/jsx-runtime").JSX.Element;
export declare const A: ({ children, cn, cnIgnoreWrongUsage, grow, gap, p, wd, style, click, href, onClick, onKeyDown, role, tabIndex, ...rest }: DProps & {
    click?: () => void;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) => import("react/jsx-runtime").JSX.Element;
export declare const Btn: ({ children, grow, gap, p, click, color, ghost, sm, ...rest }: DProps & {
    click?: () => void;
    color?: Color;
    ghost?: boolean;
    sm?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) => import("react/jsx-runtime").JSX.Element;
export declare const Tint: (props: DProps & {
    color: Color;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Row: (props: DProps & {
    ratio?: number;
    align?: "mid" | "start" | "end";
}) => import("react/jsx-runtime").JSX.Element;
export declare const Toolbar: (props: DProps) => import("react/jsx-runtime").JSX.Element;
export declare const Modal: (props: DProps & {
    open: boolean;
}) => import("react/jsx-runtime").JSX.Element | null;
export declare const Input: ({ cn, cnIgnoreWrongUsage, grow, ...rest }: DProps & React.InputHTMLAttributes<HTMLInputElement>) => import("react/jsx-runtime").JSX.Element;
export declare const Textarea: ({ cn, cnIgnoreWrongUsage, ref, grow, ...rest }: DProps & React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    ref?: React.RefObject<HTMLTextAreaElement | null>;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Select: ({ cn, cnIgnoreWrongUsage, grow, ...rest }: DProps & React.SelectHTMLAttributes<HTMLSelectElement>) => import("react/jsx-runtime").JSX.Element;
export declare const Grid: (props: DProps & {
    cols?: number;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Hr: ({ vertical, color, grow, gap, p, ...rest }: DProps & {
    vertical?: boolean;
    color?: Color | "gray";
}) => import("react/jsx-runtime").JSX.Element;
export declare const Progress: ({ value, color, dot, grow, gap, p, ...rest }: DProps & {
    value: number;
    color?: Color;
    dot?: boolean;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Dropzone: ({ children, onFiles, multiple, accept, click, onClick, onDragOver, onDrop, ...rest }: DProps & {
    onFiles: (files: File[]) => void;
    multiple?: boolean;
    accept?: string;
    click?: () => void;
} & React.HTMLAttributes<HTMLDivElement>) => import("react/jsx-runtime").JSX.Element;
export declare const Code: (props: DProps & {
    highlight?: string;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Md: ({ children, className }: {
    children: string;
    className?: string;
}) => import("react/jsx-runtime").JSX.Element;
