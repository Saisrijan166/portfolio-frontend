"use client";

import type { LucideIcon } from "lucide-react";
import type { PortfolioMode } from "@/store/usePortfolioBootstrapStore";
import type { SharePortfolioVariant } from "@/lib/sharePortfolio";

import { BadgeCheck, FileSearch, Share2, FileEdit } from "lucide-react";
import { memo } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { usePortfolioPromptStore } from "@/store/usePortfolioModalStore";
import { useDeviceType } from "@/hooks";
import { useSystemTheme } from "@/context/SystemThemeContext";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useWindowManager } from "@/lib/windowManager";
import { TOPBAR_HEIGHT, M_TOPBAR_HEIGHT, DOCK_WIDTH } from "@/lib/constants";
import { buildLandingPageUrl, buildLoginUrl, buildPortfolioPageUrl } from "@/lib/publicUrls";
import SharePortfolioButton from "@/components/system/SharePortfolioButton";
import { useSpotlight } from "@/hooks/useSpotlight";

// ─── Desktop App Definition ─────────────────────────────────────────────────
export type DesktopAppItem = {
    id: string;
    label: string;
    icon: LucideIcon;
    tooltipKey?: string;
    modes?: PortfolioMode[];
    onClick: () => void;
    shareProps?: {
        variant: SharePortfolioVariant;
        portfolioUrl: string;
        adminLoginUrl?: string;
    };
};

// ─── Registry — add new desktop apps here ────────────────────────────────────
function useDesktopApps(): DesktopAppItem[] {
    const { mode, username } = usePortfolio();
    const openPrompt = usePortfolioPromptStore((s) => s.openPrompt);
    const openWindow = useWindowManager((s) => s.open);
    const resolvedUsername = username?.trim() || "";
    const shareVariant: SharePortfolioVariant = mode === "admin" ? "admin" : "portfolio";
    const portfolioUrl = !resolvedUsername
        ? ""
        : mode === "admin"
            ? buildPortfolioPageUrl(resolvedUsername)
            : buildLandingPageUrl(resolvedUsername);
    const loginUrl = buildLoginUrl();

    const apps: DesktopAppItem[] = [
        {
            id: "about-portfolio",
            label: "About Portfolio",
            icon: BadgeCheck,
            tooltipKey: "DESKTOP_APP_ABOUT",
            onClick: () => openPrompt({ mode, trigger: "app" }),
        },
        {
            id: "resume-ai",
            label: "Resume AI",
            icon: FileSearch,
            tooltipKey: "DESKTOP_APP_RESUME_AI",
            modes: ["admin"],
            onClick: () => openWindow("resume_ai"),
        },
        {
            id: "share-portfolio",
            label: "Share Portfolio",
            icon: Share2,
            tooltipKey: "DESKTOP_APP_SHARE",
            onClick: () => undefined,
            shareProps: {
                variant: shareVariant,
                portfolioUrl,
                adminLoginUrl: loginUrl,
            },
        },
        {
            id: "resume_generator",
            label: "Resume Gen",
            icon: FileEdit,
            tooltipKey: "DESKTOP_APP_RESUME_GENERATOR",
            modes: ["admin"],
            onClick: () => openWindow("resume_generator"),
        }
    ];

    return apps.filter((app) => !app.modes || app.modes.includes(mode));
}

// ─── Single app icon ─────────────────────────────────────────────────────────
function DesktopAppIcon({ app }: { app: DesktopAppItem }) {
    const Icon = app.icon;
    const { theme } = useSystemTheme();
    const { wallpaper } = useSettingsStore();
    const isLightWP = wallpaper.isLight ?? false;
    const textColorClass = isLightWP ? "text-[var(--os-text)]" : (theme === "light" ? "text-[var(--os-bg)]/90" : "text-[var(--os-text)]");
    const iconColorClass = isLightWP ? "text-[var(--os-text)]" : (theme === "light" ? "text-[var(--os-bg)]/75" : "text-[var(--os-text)]");

    const { isActive: isSpotlightActive } = useSpotlight();

    if (app.shareProps) {
        return (
            <div className={`${textColorClass} ${isSpotlightActive ? 'pointer-events-none' : ''}`}>
                <SharePortfolioButton
                    variant={app.shareProps.variant}
                    portfolioUrl={app.shareProps.portfolioUrl}
                    adminLoginUrl={app.shareProps.adminLoginUrl}
                    label={app.label}
                    desktopApp
                    tooltip={app.tooltipKey}
                />
            </div>
        );
    }

    return (
        <button
            onClick={() => {
                if (isSpotlightActive) return;
                app.onClick();
            }}
            data-tooltip={app.tooltipKey}
            className="
        group flex flex-col items-center gap-1.5
        cursor-pointer select-none
        transition-transform duration-150
        active:scale-100
      "
            aria-label={app.label}
        >
            <div
                className={`
          flex items-center justify-center
          h-12 w-12 rounded-2xl transition-all duration-200
          ${iconColorClass}
          group-hover:bg-[var(--os-bg)]/45
          group-hover:border-[var(--os-bg)]
          group-hover:scale-110
          group-hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]
        `}
            >
                <Icon size={34} strokeWidth={1.2} />
            </div>
            <span
                className={`
          text-[12px] font-medium leading-tight text-center
          ${textColorClass}
          drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]
          transition-colors duration-200
          max-w-[60px] truncate text-wrap
        `}
            >
                {app.label}
            </span>
        </button>
    );
}

// ─── Desktop Apps Layer ──────────────────────────────────────────────────────
function DesktopAppsLayer() {
    const apps = useDesktopApps();
    const { isMobile } = useDeviceType();

    if (apps.length === 0) return null;

    const topOffset = isMobile ? M_TOPBAR_HEIGHT + 12 : TOPBAR_HEIGHT + 12;
    const leftOffset = isMobile ? 12 : DOCK_WIDTH + 12;

    return (
        <div
            data-spotlight-id="desktop-apps"
            className="ml-0 mt-10 lg:-ml-12 lg:mt-2 absolute z-[25] pointer-events-auto flex flex-col lg:gap-6 gap-3"
            style={{
                top: topOffset,
                left: leftOffset,
            }}
        >
            {apps.map((app) => (
                <DesktopAppIcon key={app.id} app={app} />
            ))}
        </div>
    );
}

export default memo(DesktopAppsLayer);
