// src/components/desktop/DesktopShellClient.tsx

"use client";

import dynamic from 'next/dynamic';
import { TOPBAR_HEIGHT, DOCK_WIDTH, M_TOPBAR_HEIGHT } from '@/lib/constants';
import { useDeviceType } from "@/hooks";
import DesktopLoader from './DesktopLoader';
import SystemVisualEffects from '../system/SystemVisualEffects';
import { useKeyboardShortcuts } from "@/lib/useKeyboardShortcuts";
import TipEngine from "../system/TipEngine";
import TipActivityListener from '../system/TipActivityListener';

const DesktopTopbar = dynamic(() => import('./topbar/TopBar'), { ssr: false });
const Dock = dynamic(() => import('./dock/Dock'), { ssr: false });
const WindowLayer = dynamic(() => import('./window/WindowLayer'), { ssr: false });
const WallpaperLayer = dynamic(() => import('./wallpaper/WallpaperLayer'), { ssr: false });
const MobileDock = dynamic(() => import('../mobile/MobileDock'), { ssr: false });
const DesktopQuickActions = dynamic(() => import('./DesktopQuickActions'), { ssr: false });
const GlobalActivityNotifier = dynamic(() => import("../system/GlobalActivityNotifier"), { ssr: false });
const ActivitiesOverlay = dynamic(() => import("./activities/ActivitiesOverlay"), { ssr: false });
const DesktopWidgetLayer = dynamic(() => import("./widgets/DesktopWidgetLayer"), { ssr: false });

export default function DesktopShellClient() {
  const { isMobile } = useDeviceType();
  useKeyboardShortcuts();

  return (
    <div
      className="w-screen relative overflow-hidden select-none"
      style={{
        height: isMobile ? '100dvh' : '100vh',
      }}
    >
      <SystemVisualEffects />
      <GlobalActivityNotifier />
      <TipEngine />
      <TipActivityListener />

      {/* LOADER OVERLAY */}
      <DesktopLoader />

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-100"
        style={{ height: isMobile ? M_TOPBAR_HEIGHT : TOPBAR_HEIGHT }}
      >
        <DesktopTopbar />
      </div>

      {/* Left Dock */}
      {!isMobile &&
        <div
          className="absolute top-0 left-0 bottom-0 z-99"
          style={{ width: DOCK_WIDTH }}
        >
          <Dock />
        </div>
      }

      {/* Desktop content area  */}
      <main
        className="absolute inset-0 z-[20] pointer-events-auto"
        style={{
          marginLeft: isMobile ? "" : DOCK_WIDTH,
          // paddingTop: TOPBAR_HEIGHT,
          // paddingBottom: isMobile ? M_DOCK_HEIGHT : "",
          display: 'flex',
          overflow: 'hidden'
        }}
      >
        {/* <WallpaperLayer /> */}
        <DesktopWidgetLayer />
      </main>

      <DesktopQuickActions />

      {/* Window layer */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        <WindowLayer />
      </div>

      {/* Activities Overlay */}
      <ActivitiesOverlay />

      {isMobile &&
        <div>
          <MobileDock />
        </div>
      }
    </div>
  );
};
