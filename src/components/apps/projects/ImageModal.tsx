// src/components/apps/projects/ImageModal.tsx

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useDeviceType } from "@/hooks/useDeviceType";
import { useWindowManager } from "@/lib/windowManager";
import GlobalLoader from "@/components/system/GlobalLoader";

type Props = {
    images: string[];
    currentIndex: number | null;
    onClose: () => void;
    onChange: (index: number) => void;
};

export function ImageModal({
    images,
    currentIndex,
    onClose,
    onChange,
}: Props) {
    const hasImages = images.length > 0;
    const isOpen = currentIndex !== null && hasImages;
    const { isMobile } = useDeviceType();
    const [imageLoaded, setImageLoaded] = useState(false);

    useEffect(() => {
        if (isOpen) {
            Promise.resolve().then(() => setImageLoaded(false));
        }
    }, [currentIndex, isOpen]);

    const isMaximized = useWindowManager(
        (state) => state.windows[`win-projects`]?.maximized
    );

    const goPrev = () => {
        if (currentIndex === null) return;
        onChange((currentIndex - 1 + images.length) % images.length);
    };

    const goNext = () => {
        if (currentIndex === null) return;
        onChange((currentIndex + 1) % images.length);
    };

    useEffect(() => {
        if (!isOpen) return;

        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") goNext();
            if (e.key === "ArrowLeft") goPrev();
            if (e.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [currentIndex, isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="absolute inset-0 h-full bg-[var(--os-text)]/35 backdrop-blur-[2px] flex items-center justify-center z-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className={`relative ${!isMaximized ? "w-[70%]" : "w-[95%]"} max-w-5xl aspect-video flex items-center justify-center`}
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Image */}
                        {!imageLoaded && (
                            <div className="absolute inset-0 flex items-center justify-center bg-[var(--os-bg)]/60 backdrop-blur-sm rounded">
                                <GlobalLoader label="Loading image..." />
                            </div>
                        )}

                        <Image
                            key={images[currentIndex]}   
                            src={images[currentIndex]}
                            alt="Project preview"
                            fill
                            sizes="90vw"
                            className={`object-contain rounded border-2 border-[var(--os-border)] transition-opacity duration-300 ${imageLoaded ? "opacity-100" : "opacity-0"
                                }`}
                            priority
                            unoptimized
                            onLoad={() => setImageLoaded(true)}
                        />

                        {/* Close Button */}
                        <button
                            data-tooltip="CLOSE_IMAGE"
                            onClick={onClose}
                            className="absolute top-3 right-3 p-1 rounded bg-orange-500 hover:opacity-70 cursor-pointer"
                        >
                            <X size={isMobile ? 14 : 20} />
                        </button>

                        {/* Left Arrow */}
                        {images.length > 1 && (
                            <button
                                data-tooltip="PREV_IMAGE"

                                onClick={goPrev}
                                className="absolute left-3 p-1 lg:p-1.5 rounded bg-orange-500 hover:opacity-70 cursor-pointer"
                            >
                                <ChevronLeft size={isMobile ? 18 : 28} />
                            </button>
                        )}

                        {/* Right Arrow */}
                        {images.length > 1 && (
                            <button
                                data-tooltip="NEXT_IMAGE"
                                onClick={goNext}
                                className="absolute right-3 p-1 lg:p-1.5 rounded bg-orange-500 hover:opacity-70 cursor-pointer"
                            >
                                <ChevronRight size={isMobile ? 18 : 28} />
                            </button>
                        )}

                        {/* Image Counter */}
                        {images.length > 1 && (
                            <div className="absolute -bottom-6 text-sm opacity-80">
                                {currentIndex! + 1} / {images.length}
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
