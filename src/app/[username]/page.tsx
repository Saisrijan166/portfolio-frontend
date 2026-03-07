"use client";

import { useState } from "react";
import LockScreen from "@/components/system/LockScreen";
import DesktopShell from "@/components/desktop/DesktopShell";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { publicAppRegistry } from "@/lib/appRegistry";
import React from "react";

interface Props {
    params: Promise<{
        username: string;
    }>;
}

export default function PortfolioSubdomainPage({ params }: Props) {
    const { username } = React.use(params);
    const [unlocked, setUnlocked] = useState(false);

    return (
        <PortfolioProvider username={username}>
            {!unlocked ? (
                <LockScreen onUnlock={() => setUnlocked(true)} />
            ) : (
                <DesktopShell registry={publicAppRegistry} />
            )}
        </PortfolioProvider>
    );
}
