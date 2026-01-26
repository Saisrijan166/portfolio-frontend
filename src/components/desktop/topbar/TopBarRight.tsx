// src/components/desktop/topbar/TopBarRight.tsx

"use client";

import { memo, useState, lazy, Suspense } from "react";
import {
    Wifi,
    WifiOff,
    Volume2,
    VolumeX,
    BatteryLowIcon,
    Bluetooth,
    Settings2,
    Zap,
    Plane
} from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { useDeviceType } from "@/hooks";
import { useSystemControlsStore } from "@/store/useSystemControlsStore";

const SystemControlPopup = lazy(
    () => import("../popups/SystemControlPopup")
);

const MemoSystemControlPopup = memo(SystemControlPopup);


const TopBarRight = () => {
    const { isMobile } = useDeviceType();
    const [systemPopupOpen, setSystemPopupOpen] = useState(false);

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

    return (
        <>
            {/* Right section */}
            {!isMobile &&
                <div className="flex justify-end items-center gap-3 w-1/3">
                    <div className="flex items-center gap-3 pr-2 px-2 py-0.5">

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
                className="cursor-pointer hover:opacity-90 bg-orange-500 rounded-full px-3 py-0.5 ml-1 -mr-1.5"
                data-tooltip="SYSTEM_CONTROLS"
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
            {!isMobile && lowBatteryPopup && (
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
