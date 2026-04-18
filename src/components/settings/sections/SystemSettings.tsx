// src/components/settings/sections/SystemSettings.tsx

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { getSystemMeta, getSystemInfoSections } from "@/data/systemInfo";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import SystemSkeleton from "./SystemSkeleton";

export default function SystemSettings() {
    const SYSTEM_META = getSystemMeta();
    const SYSTEM_INFO_SECTIONS = getSystemInfoSections();

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <SkeletonWrapper isLoading={loading} skeleton={<SystemSkeleton />}>
            <div className="w-full max-w-xl mx-auto space-y-6 mb-4">

                {/* LOGO */}
                <div className="flex justify-center pt-4">
                    <div className="rounded-2xl flex items-center justify-center">
                        <Image
                            src={SYSTEM_META.logo.src}
                            alt="System Logo"
                            width={SYSTEM_META.logo.width}
                            height={SYSTEM_META.logo.height}
                            priority
                            className="w-full h-full rounded-3xl object-contain"
                        />
                    </div>
                </div>

                {/* TITLE */}
                <div className="text-center space-y-1">
                    <h2 className="text-xl font-semibold tracking-wide">
                        {SYSTEM_META.name}
                    </h2>
                    <p className="text-sm opacity-70">
                        {SYSTEM_META.subtitle}
                    </p>
                </div>

                {/* INFO SECTIONS */}
                <div className="space-y-5">
                    {SYSTEM_INFO_SECTIONS.map(section => (
                        <InfoCard key={section.id} title={section.title}>
                            {section.rows.map(row => (
                                <InfoRow
                                    key={row.label}
                                    label={row.label}
                                    value={row.value}
                                />
                            ))}
                        </InfoCard>
                    ))}
                </div>

            </div>
        </SkeletonWrapper>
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
        <div className="flex justify-between text-sm gap-4">
            <span className="opacity-70 truncate">{label}</span>
            <span className="font-medium text-right truncate opacity-85">
                {value}
            </span>
        </div>
    );
}
