// src/components/desktop/window/ActivityWindowPreview.tsx

"use client";

import { useWindowManager } from "@/lib/windowManager";
import { useWindowSnapshot } from "@/hooks/useWindowSnapshot";
import { useAppRegistry } from "@/context/AppRegistryContext";

export default function ActivityWindowPreview({ appId }: { appId: string }) {
    const { registry } = useAppRegistry();
    const snapshotRef = useWindowSnapshot(appId);
    const windows = useWindowManager(s => s.windows);
    const win = Object.values(windows).find(w => w.appId === appId);
    if (!win) return null;

    const entry = registry[appId];
    if (!entry) return null;

    const width = entry.defaultSize?.width ?? 900;
    const height = entry.defaultSize?.height ?? 600;

    const scale = 0.28;

    return (
        <div
            className="
                w-full h-50
                rounded-lg overflow-hidden
                border bg-[var(--os-bg)]
                border-[var(--os-border)]
                shadow-xl
            "
        >
            {/* title bar */}
            <div className="h-7 px-2 text-sm flex items-center bg-[var(--os-hover)]/60 border-b">
                {entry.title}
            </div>

            {/* SCALE WRAPPER */}
            <div
                className="origin-top-left pointer-events-none opacity-90"
                style={{
                    transform: `scale(${scale})`,
                    width: width,
                    height: height,
                }}
            >
                {/* REAL WINDOW VIEWPORT */}
                <div
                    ref={snapshotRef}
                    className="text-xl bg-[var(--os-bg)] overflow-hidden"
                    style={{
                        width,
                        height,
                    }}
                >
                </div>
            </div>
        </div>
    );
}
