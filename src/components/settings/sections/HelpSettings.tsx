// src/components/settings/sections/HelpSettings.tsx

"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { HELP_ITEMS } from "../../../data/helpContent"

export default function HelpSettings() {
    const [openId, setOpenId] = useState<string | null>(null);

    return (
        <div className="max-w-3xl mx-auto space-y-8 mt-4 mb-4">
            <header className="space-y-1">
                <h2 className="text-base lg:text-[18px] font-semibold font-semibold tracking-wide opacity-80">Help & Tips</h2>

                <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
                    Find helpful tips and guidance on using different features of the system
                </p>
            </header>

            <div className="space-y-3">
                {HELP_ITEMS.map((item) => {
                    const isOpen = openId === item.id;

                    return (
                        <div
                            key={item.id}
                            className="border border-[var(--os-border)] rounded-lg overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenId(isOpen ? null : item.id)}
                                className="
                                    w-full flex items-center justify-between
                                    px-4 py-5 text-left
                                    hover:bg-[var(--os-hover)]/30
                                    transition
                                "
                            >
                                <span className="font-medium opacity-80 text-[15px]">{item.title}</span>
                                <ChevronDown
                                    size={20}
                                    className={`transition-transform ${isOpen ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {isOpen && (
                                <div className="px-4 py-4 text-sm opacity-80 bg-[var(--os-hover)]/20">
                                    {item.content}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
