"use client";

import FeedbackInput from "@/components/settings/sections/feedback/FeedbackInput";
import StarRating from "@/components/settings/sections/feedback/StarRating";


export default function FeedbackSettings() {

  return (
    <div className="max-w-xl space-y-10 p-2 lg:p-2 pt-2 lg:pl-10">

      {/* HEADER */}
      <header className="space-y-1">
        <h2 className="text-base lg:text-[18px] font-semibold font-semibold tracking-wide opacity-80">Feedback</h2>

        <p className="text-xs lg:text-sm text-[var(--os-text)]/60">
          Share your thoughts to help improve the system
        </p>
      </header>

      {/* STAR RATING */}
      <section className="space-y-2">
        <h3 className="text-sm lg:text-[16px] font-medium opacity-80">
          Rate your experience
        </h3>

        <p className="text-xs lg:text-sm text-[var(--os-text)]/60 mb-4">
          How satisfied are you with the system overall?
        </p>

        <StarRating
          onRate={(value) => {
            console.log("Rated:", value);
          }}
        />
      </section>

      {/* TEXT FEEDBACK */}
      <section className="space-y-2 mb-8">
        <h3 className="text-sm lg:text-[16px] font-medium opacity-80">
          Tell me more
        </h3>

        <p className="text-xs lg:text-sm text-[var(--os-text)]/60 mb-5">
          Bugs, reports, suggestions, ideas or general feedback — anything helps — all welcome
        </p>

        <FeedbackInput
          onSubmit={(message) => {
            console.log("Message:", message);
          }}
        />
      </section>
    </div>
  );
}
