"use client";

import dynamic from "next/dynamic";

const GlobalActivityNotifier = dynamic(
    () => import("./GlobalActivityNotifier"),
    { ssr: false }
);

export default function GlobalNotifierHost() {
    return <GlobalActivityNotifier />;
}
