import React, { type ReactNode } from 'react';
import * as S from '@radix-ui/react-switch';
declare const paths: Record<"plus" | "minus" | "close" | "check" | "chevron-down" | "chevron-left" | "chevron-right" | "expand" | "menu" | "copy" | "code" | "download" | "focus" | "grid" | "layers" | "home" | "folder" | "star" | "sparkle" | "message" | "send" | "mail" | "heart" | "moon" | "sun" | "sound-off" | "sound" | "wave" | "play" | "pause" | "reset" | "search" | "timer" | "calendar" | "user" | "computer" | "phone" | "sliders" | "book" | "pin" | "strength" | "progress" | "alert" | "lock",string>;
type Props<K extends keyof React.JSX.IntrinsicElements> = React.ComponentProps<K>;
export type IconName = keyof typeof paths;
export { paths as iconPaths };
export declare function Icon({ name, size, ...props }: {
    name: IconName;
    size?: number;
} & Props<'svg'>): import("react/jsx-runtime").JSX.Element;
export declare function Button({ variant, size, busy, className, disabled, type, children, ...rest }: Props<'button'> & {
    variant?: 'solid' | 'ink' | 'outline' | 'quiet' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    busy?: boolean;
}): import("react/jsx-runtime").JSX.Element;
export declare function IconButton({ icon, label, variant, ...props }: Omit<React.ComponentProps<typeof Button>, 'children'> & {
    icon: IconName;
    label: string;
}): import("react/jsx-runtime").JSX.Element;
export declare function Badge({ tone, children }: {
    tone?: 'neutral' | 'positive' | 'negative' | 'caution' | 'blue';
    children: ReactNode;
}): import("react/jsx-runtime").JSX.Element;
export declare function Card({ className, ...rest }: Props<'div'>): import("react/jsx-runtime").JSX.Element;
export declare function Field({ label, hint, error, id, className, ...props }: Props<'input'> & {
    label: string;
    hint?: string;
    error?: string;
}): import("react/jsx-runtime").JSX.Element;
export declare function Select({ label, children, id, className, ...rest }: Props<'select'> & {
    label: string;
}): import("react/jsx-runtime").JSX.Element;
export declare function Switch({ label, hint, id, ...props }: React.ComponentProps<typeof S.Root> & {
    label: string;
    hint?: string;
}): import("react/jsx-runtime").JSX.Element;
export declare function Checkbox({ label, ...rest }: Props<'input'> & {
    label: string;
}): import("react/jsx-runtime").JSX.Element;
export declare function Progress({ label, value, max }: {
    label: string;
    value: number;
    max?: number;
}): import("react/jsx-runtime").JSX.Element;
export declare function Notice({ tone, title, children }: {
    tone?: 'positive' | 'negative' | 'caution' | 'blue';
    title: string;
    children?: ReactNode;
}): import("react/jsx-runtime").JSX.Element;
export declare function Accordion({ items, defaultOpen }: {
    items: {
        id: string;
        title: string;
        content: ReactNode;
    }[];
    defaultOpen?: string;
}): import("react/jsx-runtime").JSX.Element;
type Item = {
    id: string;
    label: string;
    icon?: IconName;
};
export declare function Tabs({ items, label, value, defaultValue, onChange }: {
    items: (Item & {
        content: ReactNode;
    })[];
    label: string;
    value?: string;
    defaultValue?: string;
    onChange?: (v: string) => void;
}): import("react/jsx-runtime").JSX.Element;
export declare function Navigation({ items, current, vertical, label, onNavigate }: {
    items: (Item & {
        href?: string;
    })[];
    current: string;
    vertical?: boolean;
    label?: string;
    onNavigate?: (id: string) => void;
}): import("react/jsx-runtime").JSX.Element;
export declare function Dialog({ title, description, trigger, children, open, onOpenChange, className, container }: {
    title: string;
    description?: string;
    trigger?: React.ReactElement;
    children: ReactNode;
    open?: boolean;
    onOpenChange?: (v: boolean) => void;
    className?: string;
    container?: HTMLElement;
}): import("react/jsx-runtime").JSX.Element;
export type ChatMessage = {
    role: 'user' | 'assistant';
    text: string;
};
export type Reply = (messages: ChatMessage[], signal: AbortSignal) => Promise<string>;
/** The host supplies a response adapter. Nothing leaves the device by default. */
export declare function Chat({ name, greeting, welcome, avatar, reply, suggestions, placeholder, onCue }: {
    name: string;
    greeting: string;
    welcome?: ReactNode;
    avatar?: ReactNode;
    reply: Reply;
    suggestions?: string[];
    placeholder?: string;
    onCue?: (cue: 'send' | 'reply') => void;
}): import("react/jsx-runtime").JSX.Element;
