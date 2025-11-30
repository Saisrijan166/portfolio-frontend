// src/components/desktop/WindowLayer.tsx
'use client';

import React from 'react';
import { useWindowManager } from '@/lib/windowManager';
import { motion, AnimatePresence } from 'framer-motion';

const WindowLayer: React.FC = () => {
  const windows = useWindowManager((s) => s.windows);
  const focusWindow = useWindowManager((s) => s.focusWindow);
  const closeWindow = useWindowManager((s) => s.closeWindow);

  const winArray = Object.values(windows).filter((w) => w.isOpen && !w.isMinimized);
console.log("sss");
  return (
    <AnimatePresence>
      {winArray.map((w) => (
        <motion.div
          key={w.id}
          initial={{ scale: 0.98, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.98, opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={() => focusWindow(w.id)}
          className="absolute bg-white/95 shadow-2xl rounded overflow-hidden"
          style={{
            left: w.x,
            top: w.y,
            width: w.width,
            height: w.height,
            zIndex: w.zIndex,
            pointerEvents: 'auto'
          }}
        >
          <div className="h-full flex flex-col">
            <div className="h-9 bg-gradient-to-r from-gray-100 to-gray-50 flex items-center justify-between px-3 border-b">
              <div className="text-sm font-medium">{w.title}</div>
              <div className="flex gap-2">
                <button onClick={() => closeWindow(w.id)} aria-label="Close" className="px-2">✕</button>
              </div>
            </div>
            <div className="flex-1 p-4 overflow-auto">
              {/* placeholder content — later each window will render its own routed content */}
              <div className="text-sm text-gray-700">Window content for <strong>{w.title}</strong> goes here.</div>
            </div>
          </div>
        </motion.div>
      ))}
    </AnimatePresence>
  );
};

export default WindowLayer;
