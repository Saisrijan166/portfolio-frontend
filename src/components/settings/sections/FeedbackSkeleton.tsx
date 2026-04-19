// src/components/settings/sections/FeedbackSkeleton.tsx

"use client";

import { Skeleton } from "@/components/ui/Skeleton";

export default function FeedbackSkeleton() {
    return (
        <div className="p-2 lg:p-7 lg:mt-1 max-w-5xl space-y-8 mx-auto mt-3 animate-pulse" role="status" aria-live="polite" aria-busy="true">
            <header className="space-y-2">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-72" />
            </header>

            <div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
                <section className="rounded-3xl border border-[var(--os-border)]/30 p-5 space-y-5">
                    <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[var(--os-hover)]/20 p-1">
                        <Skeleton className="h-9 rounded-full" />
                        <Skeleton className="h-9 rounded-full" />
                    </div>

                    <div className="mt-5 rounded-2xl border border-[var(--os-border)]/30 p-4 space-y-4">
                        <Skeleton className="h-5 w-32" />
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-4/5" />
                        </div>
                        <div className="flex gap-2 pt-2">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <Skeleton key={i} className="h-8 w-8 rounded-full" />
                            ))}
                        </div>
                    </div>
                </section>

                <section className="rounded-3xl border border-[var(--os-border)]/30 p-5 space-y-4">
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-5 w-32" />
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>

                    <Skeleton className="h-40 w-full rounded-2xl" />
                    <Skeleton className="h-11 w-full rounded-2xl" />

                    <div className="flex items-center justify-between gap-3 pt-2">
                        <div className="space-y-1">
                            <Skeleton className="h-3 w-48" />
                            <Skeleton className="h-3 w-64" />
                        </div>
                        <Skeleton className="h-10 w-24 rounded-full" />
                    </div>
                </section>
            </div>
        </div>
    );
}
