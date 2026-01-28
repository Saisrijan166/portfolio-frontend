export type SettingsSection = {
  id: string;
  title: string;
};

export const SETTINGS_SECTIONS: SettingsSection[] = [
  { id: "profile", title: "Profile" },
  { id: "window", title: "Window Management" },
  { id: "appearance", title: "Appearance" },
  { id: "input", title: "Input & Controls" },
  { id: "notifications", title: "Notifications" },
  { id: "widgets", title: "Widgets" },
  { id: "system", title: "System" },
  { id: "feedback", title: "Feedback / Tell Me" },
  { id: "help", title: "Help" },
];
