// src/components/apps/admin/AdminCharacterCount.tsx

"use client";

type Props = {
    value: string | null | undefined;
    max: number;
    className?: string;
};

export default function AdminCharacterCount({ value, max, className = "" }: Props) {
    const length = (value || "").length;
    const nearingLimit = length >= Math.floor(max * 0.9);

    return (
        <p
            className={`text-[11px] -mt-1 text-right ${length === max ? "text-red-500/90" : nearingLimit ? "text-red-400/70" : "opacity-40"} ${className}`.trim()}
        >
            {length} / {max} characters
        </p>
    );
}
