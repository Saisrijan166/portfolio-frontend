"use client";

export default function ChatMessages() {
  return (
    <div className="space-y-3 text-sm">
      <div className="max-w-[85%] rounded-xl px-3 py-2 bg-[var(--os-hover)]">
        👋 Hi! How can I help you today?
      </div>

      <div className="ml-auto max-w-[85%] rounded-xl px-3 py-2 bg-[var(--os-text)] text-[var(--os-bg)]">
        Change my wallpaper
      </div>

      <div className="max-w-[85%] rounded-xl px-3 py-2 bg-[var(--os-hover)]">
        Sure! Open Appearance → Wallpapers 😊
      </div>
    </div>
  );
}
