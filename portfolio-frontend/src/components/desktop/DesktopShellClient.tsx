"use client";

import dynamic from 'next/dynamic';
import { WALLPAPER_PUBLIC_PATH, TOPBAR_HEIGHT, DOCK_WIDTH } from '@/lib/constants';

const DesktopTopbar = dynamic(() => import('./TopBar'), { ssr: false });
const DesktopDock = dynamic(() => import('./Dock'), { ssr: false });
const WindowLayer = dynamic(() => import('./WindowLayer'), { ssr: false });

export default function DesktopShellClient() {
  return (
    <div
      className="w-screen h-screen relative overflow-hidden select-none"
      style={{
        backgroundImage: `url(${WALLPAPER_PUBLIC_PATH})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 h-[28px] bg-black z-40">
        <DesktopTopbar />
      </div>

      {/* Left Dock */}
      <div
        className="absolute top-0 left-0 bottom-0 z-30"
        style={{ width: DOCK_WIDTH }}
      >
        <DesktopDock />
      </div>

      {/* Desktop content area (for future widgets/windows) */}
      <main
        className="absolute inset-0 z-10"
        style={{
          marginLeft: DOCK_WIDTH,
          paddingTop: TOPBAR_HEIGHT
        }}
      >
        {/* preserve the desktop area for later windows/interactive things */}
      </main>

      {/* Window layer */}
      <div className="absolute inset-0 z-50 pointer-events-none">
        <WindowLayer />
      </div>
    </div>
  );
};
