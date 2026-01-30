export type SettingsSection = {
  id: string;
  title: string;
  desktopOnly?: boolean
};

export const SETTINGS_SECTIONS: SettingsSection[] = [
  { id: "profile", title: "Profile" },
  { id: "window", title: "Window Management", desktopOnly: true },
  { id: "appearance", title: "Appearance" },
  { id: "input", title: "Input & Controls", desktopOnly: true },
  { id: "notifications", title: "Notifications" },
  { id: "widgets", title: "Widgets" },
  { id: "system", title: "System" },
  { id: "feedback", title: "Feedback / Tell Me" },
  { id: "help", title: "Help" },
];
