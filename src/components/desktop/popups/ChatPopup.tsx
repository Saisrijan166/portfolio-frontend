"use client";

export default function ThemePopup({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute bottom-16 right-0 w-56 rounded-xl
                    bg-black/70 backdrop-blur-xl
                    border border-white/10 text-white p-4 shadow-xl">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm opacity-80">Theme</span>
        <button onClick={onClose} className="opacity-60 hover:opacity-100">✕</button>
      </div>

      <div className="space-y-2 text-sm">
        <button className="w-full text-left hover:opacity-80">🌙 Dark</button>
        <button className="w-full text-left hover:opacity-80">☀️ Light</button>
        <button className="w-full text-left hover:opacity-80">🎛 System</button>
      </div>
    </div>
  );
}
