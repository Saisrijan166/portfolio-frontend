"use client";

import { useSystemTime } from "@/hooks/useSystemTime";
import { memo } from "react";
import CalenderPopup
  from "./popups/CalenderPopup";
const Clock = () => {
  const { date, time, dateTimeOpen, setDateTimeOpen } = useSystemTime();

  return (
    <>
      <div
        onClick={() => setDateTimeOpen(!dateTimeOpen)}
        className="text-[14.5px] hover:bg-black/15 rounded-full px-3 flex gap-3"
      >
        <span>{date}</span>
        <span>{time}</span>
      </div>

      {dateTimeOpen && <CalenderPopup setDateTimeOpen={setDateTimeOpen} />}
    </>
  );
};

export default memo(Clock);
