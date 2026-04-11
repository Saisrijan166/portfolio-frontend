// src/components/settings/sections/AppearanceSkeleton.tsx

"use client";

import { Skeleton } from "@/components/ui/Skeleton";

export default function AppearanceSkeleton() {
    return (
        <div className="mx-auto max-w-5xl space-y-9 p-2 animate-pulse" role="status" aria-live="polite" aria-busy="true">
            {/* HEADER SKELETON */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                    <Skeleton className="h-6 w-32 lg:h-7" />
                    <Skeleton className="h-4 w-64" />
                </div>
                <Skeleton className="h-10 w-full sm:w-40 rounded-xl" />
            </div>

            {/* WALLPAPER SECTION SKELETON */}
            <div className="space-y-4">
                <Skeleton className="h-5 w-28 uppercase tracking-wider" />

                <div className="space-y-4">
                    <Skeleton className="h-4 w-32" />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[1, 2, 3].map((i) => (
                            <Skeleton key={i} className="h-24 w-full rounded-xl" />
                        ))}
                    </div>
                </div>

                <div className="space-y-4 pt-4">
                    <Skeleton className="h-4 w-24" />
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {[1, 2, 3].map((i) => (
                            <Skeleton key={i} className="aspect-video w-full rounded-xl" />
                        ))}
                    </div>
                </div>
            </div>

            {/* THEME SECTION SKELETON */}
            <div className="space-y-6">
                <Skeleton className="h-5 w-24 uppercase tracking-wider" />

                {[1, 2].map((cat) => (
                    <div key={cat} className="space-y-4">
                        <Skeleton className="h-4 w-20" />
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="rounded-xl border border-[var(--os-border)]/30 p-3 space-y-3">
                                    <Skeleton className="h-14 w-full rounded-lg" />
                                    <Skeleton className="h-3 w-16" />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
