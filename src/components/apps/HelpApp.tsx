// src/components/apps/HelpApp.tsx

import HelpSettings from "@/components/settings/sections/HelpSettings";

export default function HelpApp() {
    return (
        <div
            className="p-4 lg:p-8 overflow-auto opacity-100 no-scrollbar"
        >
            <HelpSettings/>
        </div>
    );
}
