// src/components/desktop/topbar/TopBarRight.tsx

"use client";

import { memo, useState, lazy, Suspense } from "react";
import {
    CircleUserRound,
    Wifi,
    WifiOff,
    Volume2,
    VolumeX,
    BatteryLowIcon,
    Bluetooth,
    Settings2,
    Zap,
    ExternalLink,
    Plane,
    Copy,
    Check,
    HelpCircle
} from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { useDeviceType } from "@/hooks";
import { useSystemControlsStore } from "@/store/useSystemControlsStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useWindowManager } from "@/lib/windowManager";
import { useActivitiesStore } from "@/store/useActivitiesStore";
import { usePathname } from "next/navigation";
import { buildLandingPageUrl } from "@/lib/publicUrls";
import { notify, useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";
import { useSpotlight } from "@/hooks/useSpotlight";
import { PUBLIC_TOUR_STEPS, ADMIN_TOUR_STEPS } from "@/data/spotlightTours";
import { usePortfolio } from "@/context/PortfolioContext";

const SystemControlPopup = lazy(
    () => import("../popups/SystemControlPopup")
);

const MemoSystemControlPopup = memo(SystemControlPopup);


const TopBarRight = () => {
    const { isMobile } = useDeviceType();
    const [systemPopupOpen, setSystemPopupOpen] = useState(false);
    const pathname = usePathname();
    const authUser = useAuthStore(s => s.user);
    const openWindow = useWindowManager(s => s.open);
    const minimizeAll = useWindowManager(s => s.minimizeAll);
    const closeActivities = useActivitiesStore(s => s.closeActivities);
    const { showSpotlight } = useSpotlight();
    const { mode } = usePortfolio();

    const handleStartTour = () => {
        minimizeAll();
        closeActivities();
        const steps = mode === 'admin' ? ADMIN_TOUR_STEPS : PUBLIC_TOUR_STEPS;
        showSpotlight({ steps });
    };

    const wifi = useSystemControlsStore(s => s.wifi);
    const toggleWifi = useSystemControlsStore(s => s.toggleWifi);

    const bluetooth = useSystemControlsStore(s => s.bluetooth);

    const sound = useSystemControlsStore(s => s.sound);
    const soundMuted = useSystemControlsStore(s => s.soundMuted);
    const toggleSound = useSystemControlsStore(s => s.toggleSound);

    const battery = useSystemControlsStore(s => s.battery);
    const charging = useSystemControlsStore(s => s.charging);
    const toggleCharging = useSystemControlsStore(s => s.toggleCharging);

    const lowBatteryPopup = useSystemControlsStore(s => s.lowBatteryPopup);
    const popupAnimate = useSystemControlsStore(s => s.popupAnimate);
    const closeLowBatteryPopup = useSystemControlsStore(
        s => s.closeLowBatteryPopup
    );
    const isAirPlaneMode = useSystemControlsStore(s => s.isAirPlaneMode);
    const isAdminView = !isMobile && pathname.startsWith("/dashboard/") && !!authUser;

    const landingPageUrl = authUser ? buildLandingPageUrl(authUser.username) : "/";
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(landingPageUrl).then(() => {
            setCopied(true);
            useGlobalNotifyStore.getState().show({
                message: "Portfolio link copied",
                type: "system"
            });
            setTimeout(() => setCopied(false), 1000);
        });
    };

    return (
        <>
            {/* Right section */}
            {!isMobile &&
                <div className="flex justify-end items-center gap-2 w-1/3">
                    {isAdminView && (
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => window.open(landingPageUrl, "_blank", "noopener,noreferrer")}
                                className="group relative inline-flex cursor-pointer items-center gap-1 overflow-hidden rounded-full px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.15em] text-black transition-all duration-300 -ml-22"
                                data-tooltip="OPEN_LIVE_PORTFOLIO"
                                data-spotlight-id="live-portfolio-btn"
                            >
                                {/* Animated Background Glow */}
                                <span className="absolute inset-0 bg-gradient-to-r from-orange-500 via-orange-400 to-orange-500 opacity-100 blur-[6px] group-hover:blur-[10px] transition-all duration-300"></span>

                                {/* Base Layer */}
                                {/* <span className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 via-orange-400 to-orange-500"></span> */}

                                {/* Shine Sweep Effect */}
                                <span className="absolute inset-0 overflow-hidden rounded-full">
                                    <span className="absolute -left-1/2 top-0 h-full w-1/2 bg-white/30 skew-x-[-25deg] opacity-0 group-hover:animate-shine"></span>
                                </span>

                                {/* Content */}
                                <span className="relative z-10 flex items-center gap-2">

                                    {/* Live Indicator Dot */}
                                    <span className="-ml-3 absolute flex h-[65%] w-[75%]">
                                        <span className="absolute inline-flex h-full w-full rounded-full bg-black opacity-45 animate-ping"></span>
                                        <span className="relative inline-flex"></span>
                                    </span>

                                    <ExternalLink size={13} className="transition-transform group-hover:scale-110" />

                                    <span className="whitespace-nowrap">Your Live Portfolio</span>
                                </span>
                            </button>

                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[var(--os-border)] bg-[var(--os-hover)]/30 p-1 transition hover:bg-[var(--os-hover)]/55"
                                data-tooltip="COPY_PORTFOLIO_LINK"
                                data-spotlight-id="copy-link-btn"
                            >
                                {copied ? <Check size={12} /> : <Copy size={12} />}
                            </button>

                            <button
                                type="button"
                                onClick={() => openWindow("account")}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--os-border)] bg-[var(--os-hover)]/30 px-2 py-0 text-[11.5px] font-semibold uppercase tracking-[0.1em] transition hover:bg-[var(--os-hover)]/55"
                                data-tooltip="OPEN_ACCOUNT"
                                data-spotlight-id="account-btn"
                            >
                                <CircleUserRound size={13} className="shrink-0" />
                                <span className="whitespace-nowrap">Account</span>
                            </button>

                        </div>
                    )}

                    <div className="flex items-center gap-3 pr-2 px-2 py-0.5">

                        {/* Take a tour button */}
                        <button
                            type="button"
                            className="p-1.5 cursor-pointer hover:opacity-90 text-[var(--os-text)] -ml-1 rounded-full transition-all"
                            data-tooltip="TAKE_TOUR"
                            onClick={handleStartTour}
                        >
                            <HelpCircle size={16} />
                        </button>

                        {/* Airplane Mode */}
                        {isAirPlaneMode && (
                            <button
                                className="cursor-pointer"
                                data-tooltip="AIRPLANE_MODE_ON"
                            >
                                <Plane size={15} />
                            </button>
                        )}
                        {/* Bluetooth */}
                        {bluetooth && (
                            <button
                                className="cursor-pointer"
                                data-tooltip="BLUETOOTH_ON"
                            >
                                <Bluetooth size={15} />
                            </button>
                        )}

                        {/* Wifi */}
                        <button
                            className="cursor-pointer mr-0.5"
                            onClick={toggleWifi}
                            data-tooltip={wifi ? "WIFI_ON" : "WIFI_OFF"}
                        >
                            {wifi ? <Wifi size={16} /> : <WifiOff size={16} />}
                        </button>

                        {/* Sound */}
                        <div
                            className="flex items-center gap-1.5 cursor-pointer -mr-0.5"
                            onClick={toggleSound}
                            data-tooltip={soundMuted ? "SOUND_MUTE" : "SOUND_UNMUTE"}
                        >
                            {soundMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                            <span className="text-xs">
                                {soundMuted ? "" : `${sound}%`}
                            </span>
                        </div>

                        {/* Battery */}
                        <div
                            className="flex items-center gap-1 cursor-pointer"
                            onClick={toggleCharging}
                            data-tooltip={
                                charging
                                    ? "BATTERY_CHARGING"
                                    : battery <= 25
                                        ? "LOW_BATTERY"
                                        : "BATTERY_STATUS"
                            }
                        >
                            <div className="flex items-center gap-2 cursor-pointer">
                                {charging && (
                                    <svg
                                        width="10"
                                        height="10"
                                        viewBox="0 0 22 22"
                                        fill="currentColor"
                                        className="text-yellow-400 mr-[-6px]"
                                    >
                                        <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
                                    </svg>
                                )}

                                <div className="relative w-2.5 h-3.5 mr-[-2px] border rounded-sm overflow-hidden">
                                    <div
                                        className={`absolute bottom-0 left-0 w-full transition-all duration-300
                                            ${battery <= 25
                                                ? "bg-red-500"
                                                : battery < 60
                                                    ? "bg-yellow-400"
                                                    : "bg-green-400"
                                            }
                                                    `}
                                        style={{ height: `${battery}%` }}
                                    />
                                </div>

                                {battery <= 25 && (
                                    <span className="text-xs ml-[-4px] mr-[-3px] text-red-500">
                                        !
                                    </span>
                                )}

                                <span className="text-xs">{battery}%</span>
                            </div>
                        </div>

                    </div>
                </div>
            }

            {/* System controls button */}
            <button
                type="button"
                className="cursor-pointer hover:opacity-90 bg-orange-500 rounded-full px-3 py-0.5 ml-1 -mr-1.5"
                data-tooltip="SYSTEM_CONTROLS"
                data-spotlight-id="system-controls-btn"
                onClick={() => setSystemPopupOpen(v => !v)}
            >
                <Settings2 size={15} />
            </button>

            {/* System controls popup */}
            <AnimatePresence>
                {systemPopupOpen && (
                    <Suspense fallback={null}>
                        <MemoSystemControlPopup
                            onClose={() => setSystemPopupOpen(false)}
                        />
                    </Suspense>
                )}
            </AnimatePresence>

            {/* Low battery popup */}
            {lowBatteryPopup && (
                <div
                    className={`
                    fixed right-2 top-10
                    bg-[#E94F4F] text-[[var(--os-text)]]
                    px-3 py-2 rounded-full shadow-lg
                    transition-all duration-300
                    ${popupAnimate
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 -translate-y-4"
                        }
                    `}
                >
                    <div className="flex items-center gap-1 font-semibold">
                        <BatteryLowIcon size={18} />
                        <span className="text-[12px]">Low battery</span>

                        <button
                            onClick={() => {
                                toggleCharging();
                                closeLowBatteryPopup();
                            }}
                            data-tooltip="CHARGE_BATTERY"
                            className="ml-2 bg-[var(--os-bg)]/80 hover:bg-[var(--os-bg)]/40
                                text-[[var(--os-text)]] px-3 py-0.5 rounded-full
                                text-[12px] cursor-pointer"
                        >
                            <Zap size={16} />
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default memo(TopBarRight);
