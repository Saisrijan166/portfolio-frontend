"use client";

import { useState, useEffect, lazy, memo } from "react";

const ThemePopup = lazy(() =>
  import("./popups/ThemePopup")
);
const ChatPopup = lazy(() =>
  import("./popups/ChatPopup")
);

const MemoThemePopup = memo(ThemePopup);
const MemoChatPopup = memo(ChatPopup);

export default function DesktopQuickActions() {
    useEffect(() => {
        Promise.all([
          import("./popups/ThemePopup"),
          import("./popups/ChatPopup")
        ])
    }, []);
    const [showTheme, setShowTheme] = useState(false);
    const [showChat, setShowChat] = useState(false);
  
    return (
      <div className="absolute bottom-6 right-6 z-30 pointer-events-auto flex flex-col gap-3">
        
        {/* Theme Button */}
        <button
          onClick={() => setShowTheme(v => !v)}
          className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-md 
                     border border-white/10 text-white 
                     hover:bg-black/80 transition"
        >
          🎨
        </button>
  
        {/* Chat Button */}
        <button
          onClick={() => setShowChat(v => !v)}
          className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-md 
                     border border-white/10 text-white 
                     hover:bg-black/80 transition"
        >
          💬
        </button>
  
        {/* Popups */}
        {showTheme && <MemoThemePopup onClose={() => setShowTheme(false)} />}
        {showChat && <MemoChatPopup onClose={() => setShowChat(false)} />}
      </div>
    );
}
