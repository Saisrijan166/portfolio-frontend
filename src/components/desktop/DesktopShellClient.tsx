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
import PortfolioPromptEngine from "../system/PortfolioModalEngine";
import PortfolioPromptModalHost from "../system/PortfolioModalHost";
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { useWindowManager } from '@/lib/windowManager';
import LivePortfolioFloatingButton from '../mobile/LivePortfolioFloatingButton';
import { usePortfolio } from '@/context/PortfolioContext';
import PortfolioAppearanceSync from '../system/PortfolioAppearanceSync';

const DesktopTopbar = dynamic(() => import('./topbar/TopBar'), { ssr: false });
const Dock = dynamic(() => import('./dock/Dock'), { ssr: false });
const WindowLayer = dynamic(() => import('./window/WindowLayer'), { ssr: false });
const WallpaperLayer = dynamic(() => import('./wallpaper/WallpaperLayer'), { ssr: false });
const MobileDock = dynamic(() => import('../mobile/MobileDock'), { ssr: false });
const DesktopQuickActions = dynamic(() => import('./DesktopQuickActions'), { ssr: false });
const DesktopAppsLayer = dynamic(() => import('./DesktopAppsLayer'), { ssr: false });
const ActivitiesOverlay = dynamic(() => import("./activities/ActivitiesOverlay"), { ssr: false });
const DesktopWidgetLayer = dynamic(() => import("./widgets/DesktopWidgetLayer"), { ssr: false });
const QuickFeedbackPopup = dynamic(() => import("./popups/QuickFeedbackPopup"), { ssr: false });
import { DesktopTour } from '../spotlight/DesktopTour';

export default function DesktopShellClient() {
  const { isMobile } = useDeviceType();
  const pathname = usePathname();
  const authUser = useAuthStore((state) => state.user);
  const { mode, username } = usePortfolio();
  const activeWindowCount = useWindowManager((state) =>
    Object.values(state.windows).filter((win) => !win.minimized).length
  );
  const showHomeLiveButton = isMobile && pathname.startsWith("/dashboard/") && !!authUser && activeWindowCount === 0;
  useKeyboardShortcuts();

  return (
    <div
      className="w-screen relative overflow-hidden select-none"
      style={{
        height: isMobile ? '100dvh' : '100vh',
      }}
    >
      <SystemVisualEffects />
      <PortfolioAppearanceSync />
      <TipEngine />
      <TipActivityListener />
      <PortfolioPromptEngine />
      <DesktopTour />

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
        data-spotlight-id="desktop-main"
        className="absolute inset-0 z-[20] pointer-events-auto"
        style={{
          marginLeft: isMobile ? "" : DOCK_WIDTH,
          // paddingTop: TOPBAR_HEIGHT,
          // paddingBottom: isMobile ? M_DOCK_HEIGHT : "",
          display: 'flex',
          overflow: 'hidden'
        }}
      >
        <WallpaperLayer />
        <DesktopWidgetLayer />
        <DesktopAppsLayer />
      </main>

      <DesktopQuickActions />

      {showHomeLiveButton && authUser && (
        <div className="absolute left-0 right-0 z-30 pointer-events-none" style={{ top: M_TOPBAR_HEIGHT + 8 }}>
          <div className="relative px-3">
            <div className="pointer-events-auto relative">
              <LivePortfolioFloatingButton username={authUser.username} align="left" className="top-0" />
            </div>
          </div>
        </div>
      )}

      {/* Window layer */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        <WindowLayer />
      </div>

      <PortfolioPromptModalHost />

      {/* Activities Overlay */}
      <ActivitiesOverlay />

      {mode === "public" && username ? <QuickFeedbackPopup username={username} /> : null}

      {isMobile &&
        <div>
          <MobileDock />
        </div>
      }
    </div>
  );
};
