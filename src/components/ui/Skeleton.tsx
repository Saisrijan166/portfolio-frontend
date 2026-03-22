// src/components/ui/Skeleton.tsx
import React from "react";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
}

/**
 * Base primitive for a Skeleton block.
 * Wraps Tailwind's animate-pulse.
 */
export function Skeleton({ className = "", ...props }: SkeletonProps) {
    return (
        <div
            className={`animate-pulse bg-[var(--os-hover)]/40 rounded-xl ${className}`}
            {...props}
        />
    );
}
