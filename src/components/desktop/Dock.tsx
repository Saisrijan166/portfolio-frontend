// src/components/desktop/Dock.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { dockItems } from '@/data/dock';
import { motion } from 'framer-motion';
import { useWindowManager } from '@/lib/windowManager';
import { useSystemTheme } from '@/context/SystemThemeContext';
import { useTooltip } from "@/hooks";

const Dock: React.FC = () => {
  const openWindow = useWindowManager((s) => s.openWindow);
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

  return (
    <aside className={`
        h-full flex flex-col items-center py-4 px-2 gap-3 rounded-r-2xl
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

      {/* <div className="flex-1" /> */}

      <div className="flex flex-col gap-4 mt-8">
        {dockItems.map((it) => (
          <DockIcon
            key={it.id}
            title={it.title}
            icon={it.icon}
            onClick={() =>
              openWindow({
                id: it.appWindowId ?? `win-${it.id}`,
                title: it.title,
                x: 200,
                y: 120,
                width: 720,
                height: 480,
                zIndex: 0,
                isOpen: true
              })
            }
          />
        ))}
      </div>

      <div className="mt-auto mb-4 flex flex-col gap-3 items-center">
        <DockIcon
          title="Show Apps"
          icon="/icons/show_apps.png"
          onClick={() => {
            openWindow({
              id: 'win-app-grid',
              title: 'Applications',
              x: 150,
              y: 90,
              width: 900,
              height: 600,
              zIndex: 0,
              isOpen: true
            });
          }}
        />
      </div>
    </aside>
  );
};

const DockIcon: React.FC<{
  title: string;
  icon: string;
  onClick?: () => void;
}> = ({ title, icon, onClick }) => {
  const { showTooltip, hideTooltip } = useTooltip();
  const ref = React.useRef<HTMLButtonElement>(null);

  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      onMouseEnter={() => {
        if (!ref.current) return;

        showTooltip({
          content: title,
          mode: "element",
          anchorRect: ref.current.getBoundingClientRect(),
          delay: 150
        });
      }}
      onMouseLeave={hideTooltip}
      className="w-11 h-14 relative rounded-lg flex items-center justify-center"
    >
      <Image
        src={icon}
        alt={title}
        fill
        className="object-contain"
      />
    </motion.button>
  );
};


export default Dock;
