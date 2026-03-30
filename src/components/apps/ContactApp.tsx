// src/components/apps/ContactApp.tsx

"use client";

import { memo, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AppActions } from "@/components/system/AppActions";
import { contactContent } from "@/data/portfolioContent/contactContent";
import { EmailComposer } from "@/components/system/EmailComposer";
import { useWindowManager } from "@/lib/windowManager";
import { getApiErrorMessage, publicPortfolioApi } from "@/lib/api";
import { getUsername } from "@/lib/username";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";

import { ContactDto } from "@/lib/portfolio.types";
import {
  Linkedin,
  Github,
  Instagram,
  Youtube,
  Mail,
  Globe,
  type LucideIcon,
} from "lucide-react";


function ConnectionCard({
  label,
  url,
}: {
  label: string;
  url: string;
}) {
  const iconMap: Record<string, LucideIcon> = {
    LinkedIn: Linkedin,
    GitHub: Github,
    Instagram: Instagram,
    YouTube: Youtube,
    Mail: Mail,
  };

  const Icon = iconMap[label] || Globe;
  const isMail = url.startsWith("mailto:");

  return (
    <motion.a
      href={url}
      {...(!isMail && { target: "_blank", rel: "noopener noreferrer" })}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="
        relative
        group
        h-20
        border border-[var(--os-border)]
        rounded-xl
        p-5
        overflow-hidden
        transition
        hover:bg-[var(--os-hover)]/50
        flex justify-between items-center
      "
    >
      {Icon && (
        <Icon
          size={90}
          className="
            absolute
            top-2
            right-4
            bottom-0
            opacity-8
            group-hover:opacity-17
            group-hover:text-[var(--os-text)]
            transition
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
  const username = getUsername();
  const isMaximized = useWindowManager(
    (state) => state.windows[`win-contact`]?.maximized
  );

  const [contactData, setContactData] = useState<ContactDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const fetchedRef = useRef<string | null>(null);

  useEffect(() => {
    if (fetchedRef.current === username) {
      return;
    }
    fetchedRef.current = username;
    void loadContact(username);
  }, []);

  async function loadContact(username: string) {
    try {
      setLoading(true);
      setContactData(await publicPortfolioApi.getContact(username));
    } catch (err: unknown) {
      console.error(getApiErrorMessage(err, "Failed to load contact"));
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SkeletonWrapper isLoading={loading} skeleton={<ContactAppSkeleton isMaximized={isMaximized} />}>
      <div className={`${isMaximized ? " lg:p-4 lg:mt-5" : "lg:p-7 lg:mt-1"} p-6 max-w-3xl space-y-8 mx-auto mt-3 bg-[var(--os-bg)] text-[var(--os-text)]`}>

        {/* Header */}
        <header className="space-y-1">
          <h2 className="text-base lg:text-[18px] font-semibold font-semibold tracking-wide opacity-80">
            {contactContent.header.title}
          </h2>

          <div className="text-xs lg:text-sm text-[var(--os-text)]/60">
            {contactContent.header.subtitle}
          </div>
        </header>

        {/* Tabs */}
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
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 35,
                      }}
                      className="
                      absolute
                      inset-0
                      bg-[var(--os-hover)]/70
                      border border-[var(--os-border)]/60
                      rounded-full
                    "
                    />
                  )}

                  {/* Label */}
                  <span
                    className={`
                    relative 
                    ${isActive ? "opacity-100" : "opacity-60 hover:opacity-100"}
                  `}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-h-[320px]">
          {error && !loading && (
            <div className="flex min-h-[220px] items-center justify-center rounded-xl border border-[var(--os-border)] bg-[var(--os-surface)] px-6 text-center text-sm italic opacity-60">
              Contact details could not be loaded right now.
            </div>
          )}

          {!error && activeTab === "e-mail" && contactData?.primaryEmail && (
            <EmailComposer to={contactData.primaryEmail} username={username} />
          )}

          {activeTab === "e-mail" && !error && !loading && !contactData?.primaryEmail && (
            <div className="flex min-h-[220px] items-center justify-center rounded-xl border border-[var(--os-border)] bg-[var(--os-surface)] px-6 text-center text-sm italic opacity-60">
              Email contact is not available for this portfolio right now.
            </div>
          )}

          {!error && activeTab === "professional" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {contactData?.professionalLinks && contactData.professionalLinks.length > 0 ? (
                contactData.professionalLinks.map((item) => (
                  <ConnectionCard
                    key={item.label}
                    label={item.label}
                    url={item.url}
                  />
                ))
              ) : (
                <div className="col-span-full flex items-center justify-center py-12 text-sm opacity-50 italic">
                  No links available
                </div>
              )}
            </div>
          )}

          {!error && activeTab === "social" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contactData?.socialLinks && contactData.socialLinks.length > 0 ? (
                contactData.socialLinks.map((item) => (
                  <ConnectionCard
                    key={item.label}
                    label={item.label}
                    url={item.url}
                  />
                ))
              ) : (
                <div className="col-span-full flex items-center justify-center py-12 text-sm opacity-50 italic">
                  No links available
                </div>
              )}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="pt-8">
          <AppActions
            actions={contactContent.actions}
            parentAppId={APP_ID}
          />
        </div>
      </div>
    </SkeletonWrapper>
  );
}

// ─── Contact Public Skeleton ──────────────────────────────────────────────────
function ContactAppSkeleton({ isMaximized }: { isMaximized: boolean | undefined }) {
  return (
    <div className={`${isMaximized ? " lg:p-4 lg:mt-5" : "lg:p-7 lg:mt-1"} p-6 max-w-3xl space-y-8 mx-auto mt-3 bg-[var(--os-bg)] text-[var(--os-text)] pointer-events-none select-none`}>
      <header className="space-y-2">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-72" />
      </header>

      <div className="flex gap-4 p-1 border border-[var(--os-border)]/80 rounded-full w-fit">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-9 w-24 rounded-lg" />
        ))}
      </div>

      <div className="min-h-[320px] space-y-4 pt-4">
        <div className="grid grid-cols-2 gap-4">
          <Skeleton className="h-10 w-full rounded-xl" />
          <Skeleton className="h-10 w-full rounded-xl" />
        </div>
        <Skeleton className="h-32 w-full rounded-xl" />
        <Skeleton className="h-12 w-32 rounded-xl" />
      </div>
    </div>
  );
}

export default memo(ContactApp);
