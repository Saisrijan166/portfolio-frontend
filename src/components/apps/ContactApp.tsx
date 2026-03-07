// src/components/apps/ContactApp.tsx
"use client";

import { memo, useState } from "react";
import { motion } from "framer-motion";
import { AppActions } from "@/components/system/AppActions";
import { contactContent } from "@/data/portfolioContent/contactContent";
import { EmailComposer } from "@/components/system/EmailComposer";
import { useWindowManager } from "@/lib/windowManager";
import { usePortfolio } from "@/context/PortfolioContext";
import {
  Linkedin,
  Github,
  Instagram,
  Mail,
  type LucideIcon,
} from "lucide-react";

function ConnectionCard({ label, url }: { label: string; url: string }) {
  const iconMap: Record<string, LucideIcon> = {
    LinkedIn: Linkedin,
    GitHub: Github,
    Instagram: Instagram,
    Mail: Mail,
  };

  const Icon = iconMap[label];
  const isMail = url.startsWith("mailto:");

  return (
    <motion.a
      href={url}
      {...(!isMail && { target: "_blank", rel: "noopener noreferrer" })}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="
        relative group h-20
        border border-[var(--os-border)]
        rounded-xl p-5 overflow-hidden
        transition hover:bg-[var(--os-hover)]/50
        flex justify-between items-center
      "
    >
      {Icon && (
        <Icon
          size={90}
          className="
            absolute top-2 right-4 bottom-0
            opacity-8 group-hover:opacity-17
            group-hover:text-[var(--os-text)] transition
          "
        />
      )}
      <div className="z-1">
        <div className="font-semibold opacity-70">{label}</div>
      </div>
      <div className="z-1 text-xs font-medium opacity-60 group-hover:opacity-90 transition">
        {isMail ? "Compose →" : "Visit →"}
      </div>
    </motion.a>
  );
}

function ContactApp() {
  const APP_ID = "contact";
  type TabId = "e-mail" | "professional" | "social";
  const [activeTab, setActiveTab] = useState<TabId>("e-mail");
  const isMaximized = useWindowManager(
    (state) => state.windows[`win-contact`]?.maximized
  );

  // ✅ FIX: Read from API, fall back to static content
  const { data } = usePortfolio();
  const contact = data?.contact;

  const primaryEmail = contact?.primaryEmail || contactContent.primary.email;
  const professional = contact?.professionalLinks || contactContent.professional;
  const social = contact?.socialLinks || contactContent.social;

  return (
    <div className={`${isMaximized ? " lg:p-4 lg:mt-5" : "lg:p-7 lg:mt-1"} p-6 max-w-3xl space-y-8 mx-auto mt-3 bg-[var(--os-bg)] text-[var(--os-text)]`}>

      {/* Header — static strings unchanged */}
      <header className="space-y-1">
        <h2 className="text-base lg:text-[18px] font-semibold font-semibold tracking-wide opacity-80">
          {contactContent.header.title}
        </h2>
        <div className="text-xs lg:text-sm text-[var(--os-text)]/60">
          {contactContent.header.subtitle}
        </div>
      </header>

      {/* Tabs — unchanged */}
      <div className="relative">
        <div className="flex gap-4 p-1 border border-[var(--os-border)]/80 rounded-full w-fit text-sm">
          {[
            { id: "e-mail", label: "E-Mail" },
            { id: "professional", label: "Professional" },
            { id: "social", label: "Social" },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabId)}
                className="relative px-4 py-2 rounded-lg transition cursor-pointer"
              >
                {isActive && (
                  <motion.div
                    layoutId="contactTabBackground"
                    transition={{ type: "spring", stiffness: 300, damping: 35 }}
                    className="
                      absolute inset-0
                      bg-[var(--os-hover)]/70
                      border border-[var(--os-border)]/60
                      rounded-full
                    "
                  />
                )}
                <span className={`relative ${isActive ? "opacity-100" : "opacity-60 hover:opacity-100"}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="min-h-[320px]">

        {/* ✅ FIX: Uses dynamic primaryEmail */}
        {activeTab === "e-mail" && (
          <EmailComposer to={primaryEmail} />
        )}

        {/* ✅ FIX: Uses dynamic professional links */}
        {activeTab === "professional" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {professional.map((item) => (
              <ConnectionCard key={item.label} label={item.label} url={item.url} />
            ))}
          </div>
        )}

        {/* ✅ FIX: Uses dynamic social links */}
        {activeTab === "social" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {social.map((item) => (
              <ConnectionCard key={item.label} label={item.label} url={item.url} />
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="pt-8">
        <AppActions actions={contactContent.actions} parentAppId={APP_ID} />
      </div>
    </div>
  );
}

export default memo(ContactApp);