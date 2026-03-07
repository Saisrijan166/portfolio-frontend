"use client";

import DesktopShell from '@/components/desktop/DesktopShell';
import { publicAppRegistry } from '@/lib/appRegistry';

export default function HomeClient() {
    return <DesktopShell registry={publicAppRegistry} />;
}
