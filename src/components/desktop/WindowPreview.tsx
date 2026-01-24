import { useWindowManager } from "@/lib/windowManager";
import { windowRegistry } from "@/lib/windowRegistry";

export default function WindowPreview({ appId }: { appId: string }) {
    const windows = useWindowManager(s => s.windows);

    const win = Object.values(windows).find(w => w.appId === appId);
    if (!win) return null;

    const App = windowRegistry[appId]?.component;
    if (!App) return null;

    return (
        <div
        className="
            m-1
            -mx-1
            w-60 h-40
            rounded-lg
            overflow-hidden
            border
            bg-[var(--os-bg)]
            border-[var(--os-border)]
            shadow-xl
        "
        >
            <div className="h-6 px-2 text-xs flex items-center text-[var(--os-text)] bg-[var(--os-hover)]/60 border-b border-[var(--os-border)]">
                {windowRegistry[appId].title}
            </div>

            <div className="scale-[0.4] origin opacity-50 pointer-events-none">
                <App />
            </div>
        </div>
    );
}
