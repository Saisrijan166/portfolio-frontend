"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export function DashboardSidebar({ username }: { username?: string }) {
    const pathname = usePathname();

    const tabs = [
        { name: "Profile Details", path: "/dashboard" },
        { name: "Projects", path: "/dashboard/projects" },
        { name: "Experience", path: "/dashboard/experience" },
        { name: "Skills", path: "/dashboard/skills" },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-64 shrink-0 rounded-xl border border-white/10 bg-white/5 p-4 flex flex-col space-y-2 backdrop-blur-md"
        >
            <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-500 mb-4 px-2">Settings</h2>

            {tabs.map((tab) => {
                const isActive = pathname === tab.path;
                return (
                    <Link
                        key={tab.name}
                        href={tab.path}
                        className={`w-full text-left rounded-lg px-3 py-2 text-sm font-medium transition-all ${isActive
                            ? "bg-white/10 text-white"
                            : "text-zinc-400 hover:bg-white/10 hover:text-white"
                            }`}
                    >
                        {tab.name}
                    </Link>
                );
            })}

            <div className="mt-auto pt-4 flex flex-col space-y-2 border-t border-white/10">
                <a
                    href={username ? `http://${username}.yourplatform.com` : "#"}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full text-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-2 text-xs font-medium text-indigo-300 transition-all hover:bg-indigo-500/20"
                >
                    View Live Portfolio
                </a>
            </div>
        </motion.div>
    );
}
