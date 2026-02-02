// src/components/settings/sections/SystemSettings.tsx

"use client";

import Image from "next/image";

export default function SystemSettings() {
    return (
        <div className="w-full max-w-xl mx-auto space-y-6 ">

            {/* LOGO */}
            <div className="flex justify-center pt-4">
                <div className=" rounded-2xl
                        flex items-center justify-center">
                    <Image
                        src="/gif/themes_popup.gif"
                        alt="System Logo"
                        width={120}
                        height={100}
                        priority
                    />
                </div>
            </div>

            {/* TITLE */}
            <div className="text-center space-y-1">
                <h2 className="text-xl font-semibold tracking-wide">
                    SrijanOS
                </h2>
                <p className="text-sm opacity-70">
                    Portfolio System Environment
                </p>
            </div>

            {/* INFO GRID */}
            <div className="mb-6 lg:mb-0">
                {/* SOFTWARE */}
                <InfoCard title="Software">
                    <InfoRow label="OS Name" value="SrijanOS 0.1.0" />
                    <InfoRow label="OS Type" value="64-bit Creative System" />
                    <InfoRow label="Execution Layer" value="React 19" />
                    <InfoRow label="Interface Shell" value="Next.js 16" />
                    <InfoRow label="State Management" value="Zustand" />
                    <InfoRow label="UI" value="Tailwindcss" />
                    <InfoRow label="3D Engine" value="Three.js" />
                    <InfoRow label="System Architecture" value="Client-Server" />
                </InfoCard>

            </div>
        </div>
    );
}

function InfoCard({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <div
            className="
                rounded-xl border border-[var(--os-border)]
                bg-[var(--os-hover)]/20
                p-5 space-y-6
            "
        >
            <h3 className="text-[15px] font-medium uppercase tracking-wide opacity-70">
                {title}
            </h3>
            <div className="space-y-3">
                {children}
            </div>
        </div>
    );
}

function InfoRow({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div className="flex justify-between text-sm">
            <span className="opacity-70">{label}</span>
            <span className="font-medium">{value}</span>
        </div>
    );
}
