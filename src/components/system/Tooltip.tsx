"use client";

import { motion, AnimatePresence } from "framer-motion";

interface Props {
    visible: boolean;
    content: React.ReactNode | null;
    x: number;
    y: number;
    mode: "mouse" | "element";
}

const Tooltip: React.FC<Props> = ({ visible, content, x, y, mode }) => {

    if (!content) return null;

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.96, x: -4 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.96, x: -4 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="fixed z-[9999] pointer-events-none"
                    style={{
                        left: x,
                        top: y,
                        transform:
                            mode === "element"
                                ? "translate(-50%, -100%)"
                                : "translate(0, 0)"
                    }}
                >
                    <div
                        className={`
                            relative px-3 py-1.5 rounded-xl text-xs font-medium tracking-wide shadow-lg
                            backdrop-blur-xl border-2 bg-[var(--os-bg)]
                            text-[var(--os-text)] border-[var(--os-border)]
                          `}
                    >
                        {/* Arrow (only for element mode) */}
                        {mode === "element" && (
                            <>
                                {/* Border arrow */}
                                <span
                                className="
                                  absolute left-0 top-1/2
                                  -translate-x-full -translate-y-1/2
                                  w-0 h-0
                                  border-y-[7px] border-y-transparent
                                  border-r-[7px] border-r-[var(--os-border)]
                                  "
                                  />


                                {/* Inner arrow */}
                                <span
                                className="
                                  absolute left-0 top-1/2
                                  -translate-x-[calc(100%-1px)] -translate-y-1/2
                                  w-0 h-0
                                  border-y-[6px] border-y-transparent
                                  border-r-[5px] border-r-[var(--os-bg)]
                                  "
                                  />
                            </>
                        )}

                        {content}
                    </div>

                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Tooltip;
