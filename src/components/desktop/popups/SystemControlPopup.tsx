// src/components/desktop/popups/SystemControlPopup.tsx

"use client";

import { motion } from "framer-motion";
import {
    Wifi,
    WifiOff,
    Bluetooth,
    Moon,
    Sun,
    Power,
    Zap,
    Volume2,
    SunMedium,
    Settings,
    Plane,
    BatteryFull,
    BatteryMedium,
    BatteryLow,
    BatteryCharging,
    Copy,
    Check,
    HelpCircle
} from "lucide-react";
import { useRef, useState } from "react";
import { useOutsideClick } from "@/hooks";
import { useDeviceType } from "@/hooks";
import { useSystemTheme } from "@/context/SystemThemeContext";
import { useRouter } from "next/navigation";
import { useWindowManager } from '@/lib/windowManager';
import { useActivitiesStore } from "@/store/useActivitiesStore";
import { useSystemControlsStore } from "@/store/useSystemControlsStore";
import { useConfirmationDialogStore } from "@/store/useConfirmationDialogStore";
import { useAuthStore } from "@/store/useAuthStore";
import { buildLandingPageUrl } from "@/lib/publicUrls";
import { useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";
import { getUsername } from "@/lib/username";
import { useSpotlight } from "@/hooks/useSpotlight";
import {
    PUBLIC_TOUR_STEPS,
    ADMIN_TOUR_STEPS,
    PUBLIC_MOBILE_TOUR_STEPS,
    ADMIN_MOBILE_TOUR_STEPS
} from "@/data/spotlightTours";
import { usePortfolio } from "@/context/PortfolioContext";

export default function SystemControlPopup({
    onClose,
}: {
    onClose: () => void;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const { isMobile } = useDeviceType();
    useOutsideClick(ref, onClose);

    const wifi = useSystemControlsStore(s => s.wifi);
    const toggleWifi = useSystemControlsStore(s => s.toggleWifi);

    const bluetoothConnected = useSystemControlsStore(s => s.bluetoothConnected);
    const bluetoothConnecting = useSystemControlsStore(s => s.bluetoothConnecting);
    const bluetoothDevice = useSystemControlsStore(s => s.bluetoothDevice);

    const connectBluetooth = useSystemControlsStore(s => s.connectBluetooth);
    const disconnectBluetooth = useSystemControlsStore(s => s.disconnectBluetooth);
    const deviceBattery = useSystemControlsStore(s => s.deviceBattery);

    const sound = useSystemControlsStore(s => s.sound);
    const soundMuted = useSystemControlsStore(s => s.soundMuted);

    const battery = useSystemControlsStore(s => s.battery);
    const charging = useSystemControlsStore(s => s.charging);
    const toggleCharging = useSystemControlsStore(s => s.toggleCharging);

    const brightness = useSystemControlsStore(s => s.brightness);
    const nightLight = useSystemControlsStore(s => s.nightLight);
    const isAirPlaneMode = useSystemControlsStore(s => s.isAirPlaneMode);

    const setSound = useSystemControlsStore(s => s.setSound);
    const setBrightness = useSystemControlsStore(s => s.setBrightness);
    const toggleNightLight = useSystemControlsStore(s => s.toggleNightLight);
    const toggleAPMode = useSystemControlsStore(s => s.toggleAPMode);

    const { theme, setTheme } = useSystemTheme();
    const router = useRouter();
    const openSettings = useWindowManager(s => s.open);
    const closeAll = useWindowManager((s) => s.closeAll);
    const runningCount = useWindowManager(s => s.runningCount);
    const [isShuttingDown, setIsShuttingDown] = useState(false);
    const [copied, setCopied] = useState(false);
    const closeActivities = useActivitiesStore(s => s.closeActivities);

    const isDark = theme === "dark";

    const confirm = useConfirmationDialogStore(s => s.confirm);
    const authUser = useAuthStore(s => s.user);

    const isAdminView = isMobile && !!authUser;
    const showCopyButton = isAdminView;

    const { showSpotlight } = useSpotlight();
    const { mode } = usePortfolio();

    const handleStartTour = () => {
        let steps = mode === 'admin' ? ADMIN_TOUR_STEPS : PUBLIC_TOUR_STEPS;
        if (isMobile) {
            steps = mode === 'admin' ? ADMIN_MOBILE_TOUR_STEPS : PUBLIC_MOBILE_TOUR_STEPS;
        }
        showSpotlight({ steps });
    };

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className={`
                px-1 py-1
                fixed z-110
                top-10 right-2
                w-[360px]
                max-w-[95vw]
                rounded-2xl
                bg-[var(--os-bg)]
                text-[var(--os-text)]
                border border-[var(--os-border)]
                shadow-2xl
                overflow-hidden
                ${isMobile ? "right-2 left-2 mx-auto" : ""}
              `}
        >
            {/* HEADER */}
            <div className="mt-2 flex items-center justify-between px-4 py-2">
                <div className="flex items-center gap-2 text-sm font-semibold px-4 py-1 rounded-2xl bg-[var(--os-border)]/80">
                    <div className="flex items-center gap-1">
                        <BatteryIcon level={battery} charging={charging} />
                        <span>{battery}%</span>
                    </div>
                    {isMobile &&
                        <>
                            <button
                                onClick={toggleWifi}
                                className="cursor-pointer ml-1"
                                data-tooltip={wifi ? "WIFI_ON" : "WIFI_OFF"}
                            >
                                {wifi ? <Wifi size={15} /> : <WifiOff size={14} />}
                            </button>

                            {isAirPlaneMode && (
                                <Plane size={15} className="opacity-80 ml-1" />
                            )}

                            {bluetoothConnected && (
                                <div className="flex items-center  ml-1">
                                    <Bluetooth size={13} />
                                    <span className="text-[10px]">
                                        {bluetoothDevice?.name || "Device"}
                                    </span>
                                </div>
                            )}
                        </>
                    }
                </div>

                <div className="flex items-center gap-3">

                    {showCopyButton && (
                        <button
                            className="cursor-pointer px-2 py-2 rounded-full bg-[var(--os-border)] hover:bg-[var(--os-text)]/30"
                            data-tooltip="COPY_PORTFOLIO_LINK"
                            onClick={() => {
                                const url = authUser ? buildLandingPageUrl(authUser.username) : "/";
                                navigator.clipboard.writeText(url).then(() => {
                                    setCopied(true);
                                    useGlobalNotifyStore.getState().show({
                                        message: "Portfolio link copied",
                                        type: "system"
                                    });
                                    setTimeout(() => setCopied(false), 1000);
                                });
                            }}
                        >
                            {copied ? <Check size={16} /> : <Copy size={16} />}
                        </button>
                    )}

                    {/* <Lock size={16} /> */}


                    {/* Take a tour button */}
                    {isMobile &&
                    <button
                        className="cursor-pointer px-2 py-2 rounded-full bg-[var(--os-border)] hover:bg-[var(--os-text)]/30"
                        data-tooltip="TAKE_TOUR"
                        onClick={() => { onClose(); handleStartTour(); }}
                    >
                        <HelpCircle size={17} />
                    </button>
                    }

                    <button
                        className="cursor-pointer px-2 py-2 rounded-full bg-[var(--os-border)] hover:bg-[var(--os-text)]/30"
                        data-tooltip="SETTINGS"
                        onClick={() => {
                            openSettings("settings");
                            closeActivities();
                        }}
                    >
                        <Settings size={16} />
                    </button>

                    <button
                        className="px-2 py-2 rounded-full bg-[var(--os-border)] hover:bg-[var(--os-text)]/30"
                    >
                        <Power
                            size={16}
                            className="cursor-pointer hover:text-red-500"
                            data-tooltip="POWER"
                            onClick={async () => {
                                const confirmShutdown = await confirm({
                                    title: "Shut down desktop",
                                    message: "Are you sure you want to shut down? This will close all open applications.",
                                    confirmText: "Shut Down",
                                    cancelText: "Cancel",
                                    variant: "danger",
                                });

                                if (!confirmShutdown) {
                                    return;
                                }

                                setIsShuttingDown(true);

                                setTimeout(() => {
                                    closeAll();
                                    if (authUser?.username) {
                                        router.push("/login");
                                        return;
                                    }

                                    const username = getUsername();
                                    router.push(`/${username}`);
                                }, 1300);
                            }}
                        />
                    </button>

                </div>
            </div>

            {/* SLIDERS */}
            <div className="px-4 py-4 space-y-4 -mt-1 mr-0.5 ml-0.5 mb-2">
                {/* Volume */}
                <div className="flex items-center gap-3">
                    <Volume2 size={18} />
                    <input
                        type="range"
                        min={0}
                        max={100}
                        value={soundMuted ? 0 : sound}
                        onChange={(e) => setSound(Number(e.target.value))}
                        className="w-full cursor-grabbing"
                        style={{ accentColor: "var(--os-text)" }}
                    />
                </div>

                {/* Brightness */}
                <div className="flex items-center gap-3">
                    <SunMedium size={20} />
                    <input
                        type="range"
                        min={30}
                        max={100}
                        value={brightness}
                        onChange={(e) => setBrightness(Number(e.target.value))}
                        className="w-full cursor-grabbing"
                        style={{ accentColor: "var(--os-text)" }}
                    />
                </div>
            </div>

            {/* QUICK TOGGLES */}
            <div className="px-3.5 pb-4">
                <div className="grid grid-cols-2 gap-3">
                    <Toggle
                        label="Wi-Fi"
                        icon={<Wifi size={20} />}
                        active={wifi}
                        onClick={toggleWifi}
                    />
                    <Toggle
                        label={
                            bluetoothConnecting
                                ? "Connecting..."
                                : bluetoothConnected
                                    ? bluetoothDevice?.name || "Connected"
                                    : "Bluetooth"
                        }
                        subLabel={
                            bluetoothConnected && deviceBattery !== null
                                ? `Battery ${deviceBattery}%`
                                : undefined
                        }

                        icon={<Bluetooth size={20} />}
                        active={bluetoothConnected}
                        onClick={() => {
                            if (bluetoothConnected) {
                                disconnectBluetooth();
                            } else {
                                connectBluetooth();
                            }
                        }}
                    />
                    <Toggle
                        label="Night Light"
                        icon={<Moon size={20} />}
                        active={nightLight}
                        onClick={toggleNightLight}
                    />
                    <Toggle
                        label="Dark Style"
                        icon={<Sun size={20} />}
                        active={isDark}
                        onClick={() => setTheme(isDark ? "light" : "dark")}
                    />
                    <Toggle
                        label="Airplane"
                        icon={<Plane size={20} />}
                        active={isAirPlaneMode}
                        onClick={() => toggleAPMode(!isAirPlaneMode)}
                    />
                    <Toggle
                        label="Power Mode"
                        icon={<Zap size={20} />}
                        active={charging}
                        onClick={toggleCharging}
                    />
                </div>
            </div>

            {isShuttingDown && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    className="
                        fixed inset-0
                        bg-black
                        flex items-center justify-center
                        z-[9999]
                    "
                >
                    <div className="text-white text-lg tracking-widest animate-pulse">
                        Shutting down...
                    </div>
                </motion.div>
            )}

        </motion.div>
    );
}

function Toggle({
    icon,
    label,
    active,
    subLabel,
    onClick,
}: {
    icon: React.ReactNode;
    label: string;
    active?: boolean;
    subLabel?: string;
    onClick?: () => void;
}) {
    return (
        <button
            onClick={onClick}
            data-tooltip="THEME_ITEM"
            data-tooltip-title={active ? "Enabled" : "Disabled"}
            className={`
                flex items-center gap-3
                rounded-full
                transition
                cursor-pointer px-6 py-3 bg-[var(--os-border)]
                ${active
                    ? "bg-orange-500"
                    : "bg-[var(--os-hover)] hover:bg-[var(--os-text)]/30"}
              `}
        >
            <div className="text-lg">{icon}</div>

            <div className="flex flex-col items-start text-left leading-tight">
                <span className="text-xs font-medium tracking-wide">
                    {label}
                </span>

                {subLabel && (
                    <span className="text-[10px] opacity-70">
                        {subLabel}
                    </span>
                )}
            </div>
        </button>
    );
}

function BatteryIcon({
    level,
    charging = false,
}: {
    level: number;
    charging?: boolean;
}) {
    if (charging) return <BatteryCharging size={20} />;
    if (level > 60) return <BatteryFull size={20} />;
    if (level > 25) return <BatteryMedium size={20} />;
    return <BatteryLow size={20} />;
}
