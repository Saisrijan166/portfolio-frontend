// src/components/settings/sections/feedback/StarRating.tsx

import StarRatingCore from "@/components/system/StarRating";

type Props = {
    onRate?: (value: number) => void;
};

export default function StarRating({ onRate }: Props) {
    return (
        <div className="space-y-2">
            <StarRatingCore onChange={onRate} size={46} label="Rate your experience" />
        </div>
    );
}
