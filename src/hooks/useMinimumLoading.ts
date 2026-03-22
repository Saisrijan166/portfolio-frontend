// src/hooks/useMinimumLoading.ts
import { useState, useEffect, useRef } from "react";

/**
 * A hook that ensures a loading state is shown for at least a minimum duration (e.g., to prevent flicker).
 * Once `isLoading` becomes false, if the minimum duration hasn't passed, it will wait until it does.
 * 
 * @param isLoading the actual data loading state
 * @param minDurationMs the minimum time in milliseconds to hold the true loading state (default: 400ms)
 * @returns boolean representing the smoothed loading state
 */
export function useMinimumLoading(isLoading: boolean, minDurationMs = 500): boolean {
    const [isMinLoading, setIsMinLoading] = useState(isLoading);
    const startTimeRef = useRef<number>(0);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        // Clear any pending timeout when state toggles
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        if (isLoading) {
            setIsMinLoading(true);
            startTimeRef.current = Date.now();
        } else {
            // It just finished loading. Did it meet the minimum duration?
            const elapsed = Date.now() - startTimeRef.current;
            if (elapsed < minDurationMs && startTimeRef.current !== 0) {
                // Wait for the remaining duration
                timeoutRef.current = setTimeout(() => {
                    setIsMinLoading(false);
                }, minDurationMs - elapsed);
            } else {
                // Already met the min duration, hide immediately
                setIsMinLoading(false);
            }
        }

        // Cleanup on unmount
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, [isLoading, minDurationMs]);

    return isMinLoading;
}
