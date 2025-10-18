import type { ButtonHTMLAttributes, PropsWithChildren } from "react";
import cn from "classnames";

type Props = PropsWithChildren<
    ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "ghost";
}
>;

export default function Button({ children, className, variant="primary", ...rest }: Props) {
    const base = "inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium transition shadow-sm focus:outline-none focus:ring-2";
    const style = {
        primary:  "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300",
        secondary:"bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-300",
        ghost:    "bg-gray-100 text-gray-800 hover:bg-gray-200 focus:ring-gray-300",
    }[variant];
    return <button className={cn(base, style, className)} {...rest}>{children}</button>;
}
