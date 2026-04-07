// src/components/settings/sections/HelpSettings.tsx

"use client";

import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { ADMIN_HELP_ITEMS, VIEWER_HELP_ITEMS } from "../../../data/helpContent";
import { usePortfolio } from "@/context/PortfolioContext";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import StandardSettingsSkeleton from "./StandardSettingsSkeleton";

export default function HelpSettings({ mode = "viewer" }: { mode?: "admin" | "viewer" }) {
    const [openId, setOpenId] = useState<string | null>(null);
    const { mode: portfolioMode } = usePortfolio();
    const resolvedMode = mode === "viewer" && portfolioMode === "admin" ? "admin" : mode;
    const items = resolvedMode === "admin" ? ADMIN_HELP_ITEMS : VIEWER_HELP_ITEMS;

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <SkeletonWrapper isLoading={loading} skeleton={<StandardSettingsSkeleton />}>
            <div className="max-w-3xl mx-auto space-y-8 mt-4 mb-4">
                <header className="space-y-1">
                    <h2 className="text-base lg:text-[18px] font-semibold tracking-wide opacity-80">
                        {resolvedMode === "admin" ? "Dashboard Help & Tips" : "Help & Tips"}
                    </h2>

                    <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
                        {resolvedMode === "admin"
                            ? "Guidance on managing your portfolio content and account security"
                            : "Find helpful tips and guidance on using different features of the system"
                        }
                    </p>
                </header>

                <div className="space-y-3">
                    {items.map((item) => {
                        const isOpen = openId === item.id;

                        return (
                            <div
                                key={item.id}
                                className="border border-[var(--os-border)] text-[var(--os-text)] rounded-lg overflow-hidden"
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
        </SkeletonWrapper>
    );
}
