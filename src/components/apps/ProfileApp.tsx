// src/components/apps/ProfileApp.tsx

import ProfileSettings from "@/components/settings/sections/ProfileSettings";

export default function ProfileApp() {
  return (
    <div
      className="p-4 lg:p-8 overflow-auto opacity-100"
    >
      <ProfileSettings />;
    </div>
  );

}
