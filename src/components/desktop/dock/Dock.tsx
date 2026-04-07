// src/components/desktop/dock/Dock.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { dockShowApps } from '@/data/dock';
import { motion } from 'framer-motion';
import { useWindowManager } from '@/lib/windowManager';
import { useSystemTheme } from '@/context/SystemThemeContext';
import { useDeviceType } from "@/hooks";
import { useActivitiesStore } from '@/store/useActivitiesStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useAppRegistry } from '@/context/AppRegistryContext';

const Dock: React.FC = () => {
  const { isMobile } = useDeviceType();
  const { registry } = useAppRegistry();
  const dockItems = React.useMemo(() => {
    return Object.values(registry)
      .filter((app) => app.showInDock)
      .map((app) => ({
        id: app.id,
        title: app.title,
        icon: app.icon,
      }));
  }, [registry]);

  const open = useWindowManager((s) => s.open);
  const windows = useWindowManager((s) => s.windows);

  const isAppRunning = (appId: string) =>
    Object.values(windows).some(w => w.appId === appId);

  const focusedAppId = React.useMemo(() => {
    const visibleWindows = Object.values(windows).filter(w => !w.minimized);
    if (!visibleWindows.length) return "home";

    const topWindow = visibleWindows.reduce((a, b) =>
      a.zIndex > b.zIndex ? a : b
    );

    return topWindow.appId;
  }, [windows]);

  const closeActivities = useActivitiesStore((s) => s.closeActivities);
  const minimizeAll = useWindowManager((s) => s.minimizeAll);

  const { theme } = useSystemTheme();
  const LIGHT_THEME = [
    "light"
  ];
  const getDockGradient = (theme: string) => {
    switch (theme) {
      case "softBlue":
        return `linear-gradient(
          to bottom,
          rgba(11, 60, 157, 0.5),
          var(--os-bg),
          rgba(255, 255, 255, 0.85)
        )`;

      case "Mint":
        return `linear-gradient(
          to bottom,
          rgba(4, 120, 87, 0.5),
          var(--os-bg),
          rgba(255, 255, 255, 0.85)
        )`;

      case "Lavender":
        return `linear-gradient(
          to bottom,
          rgba(109, 40, 217, 0.5),
          var(--os-bg),
          rgba(255, 255, 255, 0.85)
        )`;

      case "Peach":
        return `linear-gradient(
          to bottom,
          rgba(194, 65, 12, 0.5),
          var(--os-bg),
          rgba(255, 255, 255, 0.85)
        )`;

      default:
        return `linear-gradient(
        to bottom,
        var(--os-bg) 0%,
        rgba(0,0,0,0.15) 130%
      )`;
    }
  };

  const pinnedAppIds = React.useMemo(
    () => new Set(dockItems.map((item) => item.id)),
    []
  );

  const dynamicRunningApps = React.useMemo(() => {
    return Object.values(windows)
      .map((win) => registry[win.appId])
      .filter((app): app is NonNullable<typeof app> => Boolean(app))
      .filter((app) => !pinnedAppIds.has(app.id) && app.id !== dockShowApps.id)
      .filter((app, index, arr) => arr.findIndex((a) => a.id === app.id) === index)
      .map((app) => ({
        id: app.id,
        title: app.title,
        icon: app.icon,
      }));
  }, [windows, pinnedAppIds, registry]);

  const dockApps = React.useMemo(
    () => [
      ...dockItems.map((item) => ({
        id: item.id,
        title: item.title,
        icon: item.icon,
      })),
      ...dynamicRunningApps,
    ],
    [dynamicRunningApps]
  );

  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (focusedAppId && scrollRef.current) {
      setTimeout(() => {
        const el = scrollRef.current?.querySelector(`[data-app-id="${focusedAppId}"]`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 50);
    }
  }, [focusedAppId, dockApps.length]);


  return (
    <aside
      data-spotlight-id="desktop-dock"
      className={`
        h-full flex flex-col items-center py-4  gap-3 
        ${isMobile ? "rounded-r-2xl" : ""}
        ${LIGHT_THEME.includes(theme)
          ? "bg-gradient-to-b from-black/75 to-black/25"
          : ""
        }
      `}
      style={{
        backdropFilter: "blur(12px)",
        background: LIGHT_THEME.includes(theme)
          ? undefined
          : getDockGradient(theme)
      }}
    >

      <div ref={scrollRef} className="mt-3 pb-4 pt-5 flex-1 min-h-0 w-full pl-3.5 overflow-y-auto md:overflow-y-auto lg:overflow-y-auto no-scrollbar">
        <div className="flex flex-col gap-4">
          {dockApps.map((it) => (
            <DockIcon
              key={it.id}
              appId={it.id}
              title={it.title}
              icon={it.icon}
              onClick={() => {
                if (it.id === "home") {
                  minimizeAll();
                  closeActivities();
                  return;
                }

                open(it.id);
                closeActivities();
              }}
              running={isAppRunning(it.id)}
              focused={focusedAppId === it.id}
            />
          ))}
        </div>
      </div>

      <div className="mt-auto mb-2 flex flex-col gap-3 items-center">
        <DockIcon
          appId={dockShowApps.id}
          key={dockShowApps.id}
          data-spotlight-id="show-apps"
          title={dockShowApps.title}
          icon={dockShowApps.icon}
          running={isAppRunning(dockShowApps.id)}
          onClick={() => {
            open(dockShowApps.id);
            closeActivities();
          }}
          focused={focusedAppId === dockShowApps.id}
        />
      </div>
    </aside>
  );
};

const DockIcon: React.FC<{
  appId: string;
  title: string;
  icon: string;
  running?: boolean;
  focused?: boolean;
  onClick?: () => void;
  'data-spotlight-id'?: string;
}> = ({ appId, title, icon, running, focused, onClick, 'data-spotlight-id': spotlightId }) => {

  const previewsEnabled = useSettingsStore(
    s => s.dockWindowPreviews
  );

  return (
    <motion.button
      onClick={onClick}
      data-spotlight-id={spotlightId}
      data-tooltip="DOCK_ITEM"
      data-tooltip-preview={previewsEnabled && running ? appId : undefined}
      data-tooltip-title={title}
      data-tooltip-mode="element"
      data-app-id={appId}
      className="w-11 h-14 relative rounded-lg flex items-center justify-center cursor-pointer"
    >
      {focused && (
        <span
          className="
            absolute inset-0
            rounded-2xl
            pointer-events-none
            w-[153%]
            -left-3
            bg-[var(--os-text)]/60
            to-transparent
            opacity-40
            backdrop-blur-md
          "
        />
      )}

      <motion.div
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 350, damping: 10 }}
        className="relative w-full h-full"
      >
        <Image
          src={icon}
          alt={title}
          fill
          className="object-contain"
        />
      </motion.div>

      {running && (
        <span
          className="
            absolute
            left-[-4px]
            top-2/4
            -translate-y-1/2
            -translate-x-9/9
            w-1.5
            h-1.5
            rounded-full
            bg-[var(--os-text)]
          "
        />
      )}
    </motion.button>
  );
};


export default Dock;
