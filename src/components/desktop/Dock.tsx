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
>
          
      {/* <div className="flex-1" /> */}

      <div className="flex flex-col gap-4 mt-12">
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
          icon="/icons/apps-grid.svg"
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
      className="w-15 h-15 rounded-lg flex items-center justify-center bg-white/6 hover:bg-white/10"
      title={title}
    >
      <img src={icon} alt={title} style={{ width: '100%', height: '100%' }} />
    </motion.button>
  );
};

export default Dock;
