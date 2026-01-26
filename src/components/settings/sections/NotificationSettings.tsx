import { useSettingsStore } from "@/store/useSettingsStore";

export default function NotificationSettings() {
  const { notificationsEnabled, toggleNotifications } =
    useSettingsStore();

  return (
    <label className="flex gap-3 items-center">
      <input
        type="checkbox"
        checked={notificationsEnabled}
        onChange={toggleNotifications}
      />
      Enable Notifications
    </label>
  );
}
