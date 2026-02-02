// src/components/settings/sections/feedback/FeedbackInput.tsx

"use client";

import { useState } from "react";
import { Send, Check } from "lucide-react";

type Props = {
    onSubmit?: (message: string) => void;
};

export default function FeedbackInput({ onSubmit }: Props) {
    const [message, setMessage] = useState("");
    const [sent, setSent] = useState(false);

    function handleSubmit() {
        if (!message.trim()) return;

        onSubmit?.(message);
        setSent(true);

        setTimeout(() => {
            setMessage("");
            setSent(false);
        }, 1800);
    }

    return (
        <div className="space-y-4">

            <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Talk to the system..."
                className="
                    w-full h-32 resize-none p-3 rounded-lg
                    bg-[var(--os-hover)]/20
                    border border-[var(--os-border)]
                    focus:outline-none focus:ring-1
                    focus:ring-[var(--os-accent)]
                "
            />

            <div className="flex items-center justify-between">
                <span className="text-xs opacity-60">
                    Text feedback
                </span>

                <button
                    onClick={handleSubmit}
                    disabled={!message.trim()}
                    className={`
                        flex items-center gap-2 px-4 py-2 rounded-lg
                        text-sm font-medium transition
                        ${message.trim()
                            ? "bg-[var(--os-border)]/70 text-[var(--os-text)] opacity-60 cursor-pointer hover:bg-[var(--os-hover)]/50"
                            : "bg-[var(--os-hover)]/70 opacity-50 cursor-not-allowed"}
                        `}
                >
                    <Send size={16} />
                    Submit
                </button>
            </div>

            {sent && (
                <div className="flex items-center text-base text-green-500 gap-2">
                    <Check size={20} strokeWidth={2} />
                    <span>Feedback received</span>
                </div>
            )}

        </div>
    );
}
