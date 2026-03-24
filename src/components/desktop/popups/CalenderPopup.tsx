// src/components/desktop/popups/CalenderPopup.tsx

"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

import { useOutsideClick, useDeviceType } from "@/hooks";
import { useCalendarStore } from "@/store/useCalendarStore";
import { resolveAssetUrl } from "@/lib/publicUrls";

const DateTimePopup = () => {
  const { isMobile } = useDeviceType();

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const close = useCalendarStore((s) => s.close);

  const datetimeref = useRef<HTMLDivElement | null>(null);
  useOutsideClick(datetimeref, close);

  const today = new Date();
  const month = today.getMonth();
  const year = today.getFullYear();
  const monthName = months[month];

  // Calendar logic
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  return (
    <motion.div
      ref={datetimeref}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className={`
        fixed 
        top-[40px] left-1/2 -translate-x-1/2
        bg-[var(--os-bg)] text-[var(--os-text)]
        rounded-xl shadow-lg border-[2px] border-[var(--os-border)]
        flex
        ${isMobile ? " w-[350px] h-[280px]" : "w-[500px] h-[350px]"}
      `}
    >
      {/* LEFT — Calendar */}
      <div
        className={`
          ${isMobile ? "w-full p-4 border-r" : "w-2/3 p-6 border-r"}
        `}
      >
        <h2
          className={`
            text-center font-semibold mb-2
            ${isMobile ? "text-[16px]" : "text-[18px]"}
          `}
        >
          {monthName} {year}
        </h2>

        <div
          className={`
            grid grid-cols-7 mb-4
            ${isMobile ? "text-[11px]" : "text-[13px]"}
          `}
        >
          {days.map((d) => (
            <span key={d} className="text-center">{d}</span>
          ))}
        </div>

        <div
          className={`
            grid grid-cols-7 gap-1 mb-3
            ${isMobile ? "text-[11px]" : "text-sm"}
          `}
        >
          {Array(firstDay)
            .fill(null)
            .map((_, i) => <span key={i}></span>)}

          {Array(totalDays)
            .fill(null)
            .map((_, i) => {
              const day = i + 1;
              const isToday = day === today.getDate();

              return (
                <div
                  key={day}
                  data-tooltip={isToday ? "TODAY" : ""}
                  className={`
                    text-center rounded-full
                    ${isMobile ? "py-[2px]" : "py-1"}
                    ${isToday
                      ? "bg-blue-500 text-[var(--os-text)] font-semibold"
                      : "hover:bg-[var(--os-hover)]"
                    }
                  `}
                >
                  {day}
                </div>
              );
            })}
        </div>

        <div
          className={`
            bg-[var(--os-bg)] rounded-xl
            ${isMobile ? "px-2 py-2 text-xs" : "px-2 py-3 text-sm"}
          `}
        >
          <span className="block">Today</span>
          <span className="block italic">No Events.</span>
        </div>
      </div>

      {/* RIGHT — Time */}
      <div
        className={`
          ${isMobile ? "w-1/2 p-4" : "w-1/2 p-6"}
        `}
      >
        <h2
          className={`
            font-semibold mb-4
            ${isMobile ? "text-[13px]" : "text-[15px]"}
          `}
        >
          Time & Clocks
        </h2>

        <div className="flex flex-col gap-1">
          <div
            className={`
              font-semibold
              ${isMobile ? "text-2xl" : "text-3xl"}
            `}
          >
            {new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>

          <div className={`${isMobile ? "text-[13px]" : "text-[16px]"}`}>
            {today.toLocaleDateString(undefined, { weekday: "long" })}
          </div>
        </div>
        <div
          className={`
            absolute bottom-4 right-4
            pointer-events-none
            opacity-35
            ${isMobile ? "w-20 h-20" : "w-32 h-32"}
          `}
        >
          <Image
            src={resolveAssetUrl("/gif/weather.gif")}
            alt="Sun"
            fill
            className="object-contain"
            priority={false}
            unoptimized
          />
        </div>
      </div>
    </motion.div>
  );
};

export default DateTimePopup;
