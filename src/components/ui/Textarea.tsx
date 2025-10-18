import type { TextareaHTMLAttributes } from "react";

export default function Textarea({
                                     className = "",
                                     ...props
                                 }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
    return (
        <textarea
            {...props}
            className={
                [
                    "w-full rounded-lg border border-gray-300 px-4 py-2",
                    "focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200",
                    className,
                ].join(" ")
            }
        />
    );
}
