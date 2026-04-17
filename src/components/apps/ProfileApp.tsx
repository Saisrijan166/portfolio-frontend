import { memo } from "react";
import ProfileSettings from "@/components/settings/sections/ProfileSettings";

const ProfileApp = memo(function ProfileApp() {
  return (
    <div className="p-4 lg:p-8 overflow-auto opacity-100">
      <ProfileSettings />
    </div>
  );
});

export default ProfileApp;
