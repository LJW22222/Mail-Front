import type { ReactNode } from "react";

type CardProps = {
    children: ReactNode;
    className?: string;
};

export default function Card({ children, className = "" }: CardProps) {
    return (
        <div className={`rounded-lg border border-gray-200 bg-white p-4 shadow-sm ${className}`}>
            {children}
        </div>
    );
}

export function CardHeader({ title, className = "" }: { title: string; className?: string }) {
    return <h2 className={`mb-2 text-lg font-semibold ${className}`}>{title}</h2>;
}

export function CardBody({ children, className = "" }: { children: ReactNode; className?: string }) {
    return <div className={className}>{children}</div>;
}
