// src/components/settings/sections/StandardSettingsSkeleton.tsx

"use client";

import { Skeleton } from "@/components/ui/Skeleton";

export default function StandardSettingsSkeleton() {
    return (
        <div className="mx-auto max-w-3xl space-y-8 mt-4 animate-pulse">
            {/* HEADER SKELETON */}
            <div className="space-y-2">
                <Skeleton className="h-6 w-40 lg:h-7" />
                <Skeleton className="h-4 w-72" />
            </div>

            {/* SETTINGS GROUP SKELETON */}
            <div className="rounded-xl border border-[var(--os-border)]/30 overflow-hidden divide-y divide-[var(--os-border)]/30">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="px-5 py-6 flex items-center justify-between gap-6">
                        <div className="space-y-2 flex-1">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-3 w-64" />
                        </div>
                        <Skeleton className="h-6 w-12 rounded-full" />
                    </div>
                ))}
            </div>
        </div>
    );
}
