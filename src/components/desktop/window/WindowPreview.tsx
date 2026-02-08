// src/components/desktop/window/WindowPreview.tsx

import { windowRegistry } from "@/lib/windowRegistry";
import { useWindowSnapshot } from "@/hooks/useWindowSnapshot";

export default function WindowPreview({ appId }: { appId: string }) {
    const snapshotRef = useWindowSnapshot(appId);

    const entry = windowRegistry[appId];
    if (!entry?.component) return null;

    const width = entry.defaultSize?.width ?? 900;
    const height = entry.defaultSize?.height ?? 600;

    const scale = 0.24;

    return (
        <div
            className="
                m-1 w-60 h-40
                rounded-lg overflow-hidden
                border bg-[var(--os-bg)]
                border-[var(--os-border)]
                shadow-xl
            "
        >
            {/* title bar */}
            <div className="h-6 px-2 text-xs flex items-center bg-[var(--os-hover)]/60 border-b">
                {entry.title}
            </div>

            {/* SCALE WRAPPER */}
            <div
                className="origin-top-left pointer-events-none opacity-70"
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

