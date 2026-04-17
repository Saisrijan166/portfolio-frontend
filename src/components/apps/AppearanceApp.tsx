import { memo } from "react";
import AppearanceSettings from "@/components/settings/sections/AppearanceSettings";

const AppearanceApp = memo(function AppearanceApp() {
    return (
        <div
            className="p-4 lg:p-9 overflow-auto opacity-100"
        >
            <AppearanceSettings />
        </div>
    );
});

export default AppearanceApp;
