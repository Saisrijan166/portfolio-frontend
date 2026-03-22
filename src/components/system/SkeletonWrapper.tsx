// src/components/system/SkeletonWrapper.tsx
import React from "react";
import { useMinimumLoading } from "@/hooks/useMinimumLoading";

interface SkeletonWrapperProps {
    /** True if data is actively fetching. */
    isLoading: boolean;
    /** The skeleton UI to show while loading. */
    skeleton: React.ReactNode;
    /** The minimum duration (in ms) to hold the skeleton to prevent layout flicker. Default: 400ms */
    minDurationMs?: number;
    /** True if fetching has finished and no data was found. */
    isEmpty?: boolean;
    /** Output to show if `isEmpty` is true. If null, might just show empty space. */
    emptyState?: React.ReactNode;
    /** The actual content to render when done loading and not empty. */
    children: React.ReactNode;
}

/**
 * High-level wrapper that manages the flow between:
 * 1. Skeleton Loading (Wait min time)
 * 2. Empty State (If no data)
 * 3. Actual Content
 */
export default function SkeletonWrapper({
    isLoading,
    skeleton,
    minDurationMs = 500,
    isEmpty = false,
    emptyState = null,
    children,
}: SkeletonWrapperProps) {
    // Smoothes the isLoading state to guarantee no fast flashing
    const showSkeleton = useMinimumLoading(isLoading, minDurationMs);

    // 1. Loading
    if (showSkeleton) {
        return <>{skeleton}</>;
    }

    // 2. Finished, but no data
    if (isEmpty) {
        return <>{emptyState}</>;
    }

    // 3. Finished with data
    return <>{children}</>;
}
