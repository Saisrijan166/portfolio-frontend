// src/components/mobile/popups/MobileDesktopNotice.tsx

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

interface MobileDesktopNoticeProps {
    isMobile: boolean;
}

export default function MobileDesktopNotice({
    isMobile,
}: MobileDesktopNoticeProps) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (!isMobile) return;

        const dismissed = localStorage.getItem("mobileNoticeDismissed");
        if (!dismissed) {
            setVisible(true);
        }
    }, [isMobile]);

    const handleClose = () => {
        localStorage.setItem("mobileNoticeDismissed", "true");
        setVisible(false);
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="absolute inset-0 z-30 flex items-center justify-center bg-black/20 backdrop-blur-lg px-6 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <motion.div
                        className="max-w-md relative bg-neutral-900/90 border border-white/30 rounded-2xl p-8 shadow-2xl"
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.4 }}
                    >
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleClose();
                            }}
                            className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors p-1"
                        >
                            <X size={20} />
                        </button>
                        <h2 className="text-lg font-semibold mb-4">
                            Desktop Experience Recommended
                        </h2>

                        <div className="text-sm opacity-80 leading-relaxed ">
                            <p>
                                This is built for all the devices, but for better experience,
                                please view this portfolio on a desktop device.
                            </p>

                            <p className="mt-4">
                                You can continue on mobile, but some advanced features may be limited.
                            </p>
                        </div>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleClose();
                            }}

                            className="mt-6 px-5 py-2 rounded-lg bg-white text-black text-sm font-medium hover:opacity-90 transition"
                        >
                            Continue with mobile
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
