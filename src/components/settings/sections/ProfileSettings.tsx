import { useSettingsStore } from "@/store/useSettingsStore";

export default function ProfileSettings() {
  const { profile, setProfile } = useSettingsStore();

  return (
    <div className="space-y-6 max-w-xl">
      <h2 className="text-xl font-semibold">Profile</h2>

      <input
        className="w-full p-2 rounded bg-[var(--os-hover)]/20"
        value={profile.name}
        onChange={(e) => setProfile({ name: e.target.value })}
        placeholder="Your name"
      />
    </div>
  );
}
