// src/components/settings/sections/SystemSkeleton.tsx

"use client";

import { Skeleton } from "@/components/ui/Skeleton";

export default function SystemSkeleton() {
    return (
        <div className="w-full max-w-xl mx-auto space-y-6 mb-4 animate-pulse">
            {/* LOGO SKELETON */}
            <div className="flex justify-center pt-4">
                <Skeleton className="h-28 w-28 rounded-2xl" />
            </div>

            {/* TITLE SKELETON */}
            <div className="flex flex-col items-center space-y-2">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-32" />
            </div>

            {/* INFO CARDS SKELETON */}
            <div className="space-y-5">
                {[1, 2].map((card) => (
                    <div key={card} className="rounded-xl border border-[var(--os-border)]/30 p-5 space-y-6">
                        <Skeleton className="h-4 w-24 uppercase tracking-wider" />
                        <div className="space-y-4">
                            {[1, 2, 3].map((row) => (
                                <div key={row} className="flex justify-between">
                                    <Skeleton className="h-4 w-20" />
                                    <Skeleton className="h-4 w-32" />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
