// src/components/settings/sections/feedback/StarRating.tsx

"use client";

import { useState } from "react";
import { Star } from "lucide-react";

type Props = {
    onRate?: (value: number) => void;
};

export default function StarRating({ onRate }: Props) {
    const [hovered, setHovered] = useState<number | null>(null);
    const [rated, setRated] = useState<number | null>(null);

    function handleClick(value: number) {
        setRated(value);
        onRate?.(value);
    }

    return (
        <div className="space-y-2">

            <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((i) => {
                    const active = hovered ? i <= hovered : i <= (rated ?? 0);

                    return (
                        <button
                            key={i}
                            onMouseEnter={() => setHovered(i)}
                            onMouseLeave={() => setHovered(null)}
                            onClick={() => handleClick(i)}
                            className="p-1.5"
                        >
                            <Star
                                size={46}
                                className={`
                                    transition
                                    ${active
                                        ? "fill-yellow-400 text-yellow-400"
                                        : "text-[var(--os-text)]/30"}
                `}
                            />
                        </button>
                    );
                })}
            </div>

            <div className="text-xs opacity-60">
                Rate your experience
            </div>
        </div>
    );
}
