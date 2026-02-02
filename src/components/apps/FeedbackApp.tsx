// src/components/apps/FeedbackApp.tsx

import FeedbackSettings from "@/components/settings/sections/FeedbackSettings";

export default function FeedbackApp() {
    return (
        <div
            className="p-4 lg:p-8 overflow-auto opacity-100"
        >
            <FeedbackSettings/>
        </div>
    );
}
