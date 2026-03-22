"use client";

import DesktopShell from '@/components/desktop/DesktopShell';
import { PortfolioProvider } from '@/context/PortfolioContext';
import { publicAppRegistry } from '@/lib/appRegistry';

export default function HomeClient() {
    return (
        <PortfolioProvider>
            <DesktopShell registry={publicAppRegistry} />
        </PortfolioProvider>
    );
}
