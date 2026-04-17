"use client";

import { memo } from "react";
import AppGrid from "@/components/system/AppGrid";

const ShowAppsApp = memo(function ShowAppsApp() {
  return (
    <div className="p-6">
      <AppGrid mode="all" />
    </div>
  );
});

export default ShowAppsApp;
