// src/components/desktop/Dock.tsx
'use client';

import React from 'react';
import { dockItems } from '@/data/dock';
import { DOCK_ICON_SIZE } from '@/lib/constants';
import { motion } from 'framer-motion';
import { useWindowManager } from '@/lib/windowManager';

const Dock: React.FC = () => {
  const openWindow = useWindowManager((s) => s.openWindow);
  return (
    <aside className="h-full flex flex-col items-center py-4 px-2 gap-3 bg-gradient-to-b from-black/10 to-black/5 backdrop-blur-sm"
           style={{ width: 72 }}>
      {/* top spacer */}
      <div className="flex-1" />

      {/* dock icons */}
      <div className="flex flex-col gap-3">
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

      {/* separator */}
      <div className="w-full border-t border-white/6 my-3" />

      {/* show app grid (bottom-left-ish style) */}
      <div className="flex flex-col gap-3 items-center">
        <DockIcon title="Show Apps" icon="/icons/apps-grid.svg" onClick={() => {
          // placeholder: open app grid
          openWindow({
            id: 'win-app-grid',
            title: 'Applications',
            x: 150,
            y: 90,
            width: 900,
            height: 600,
            zIndex: 0,
            isOpen: true
          })
        }} />
        {/* Home folder bottom-right overlay icon on dock's bottom — emulate Ubuntu style */}
        <div className="relative">
          <div className="absolute -right-3 -bottom-3 z-10 w-12 h-12 rounded bg-white/8 flex items-center justify-center shadow-lg backdrop-blur-sm">
            <img src="/icons/home.svg" alt="Home" style={{ width: 28, height: 28 }} />
          </div>
        </div>
      </div>

      {/* bottom spacer */}
      <div className="flex-1" />
    </aside>
  );
};

const DockIcon: React.FC<{ title: string; icon: string; onClick?: () => void }> = ({
  title,
  icon,
  onClick
}) => {
  return (
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className="w-14 h-14 rounded-lg flex items-center justify-center bg-white/6 hover:bg-white/10 shadow-sm"
      title={title}
      style={{ width: DOCK_ICON_SIZE, height: DOCK_ICON_SIZE }}
    >
      <img src={icon} alt={title} style={{ width: '60%', height: '60%' }} />
    </motion.button>
  );
};

export default Dock;
