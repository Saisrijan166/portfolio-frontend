"use client";

import { motion } from "framer-motion";
import { useRef, type Dispatch, type SetStateAction } from "react";

import { useOutsideClick } from "../../../hooks/index";

type DateTimePopupProps = {
  setDateTimeOpen: Dispatch<SetStateAction<boolean>>;
};

const DateTimePopup = ({ setDateTimeOpen }: DateTimePopupProps) => {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const today = new Date();
  const month = today.getMonth();
  const year = today.getFullYear();
  const monthName = months[month];

  // Calendar logic
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const datetimeref = useRef(null);
  useOutsideClick(datetimeref, () => setDateTimeOpen(false));

  return (
    <motion.div
      ref={datetimeref}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className="
        absolute top-[40px] 
        left-1/2 -translate-x-1/2  
        w-[500px]
        h-[350px] 
        bg-white
        text-gray-700 
        rounded-xl 
        shadow-lg 
        border-[2px] border-gray-400
        flex
      "
    >
      {/* LEFT — Calendar */}
      <div className="w-2/3 p-6 border-r">
        <h2 className="text-[18px] font-semibold text-center mb-2">
          {monthName} {year}
        </h2>

        <div className="grid grid-cols-7 text-[13px] mb-4">
          {days.map((d) => (
            <span key={d} className="text-center">
              {d}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 text-sm gap-1 mb-3">
          {Array(firstDay)
            .fill(null)
            .map((_, i) => (
              <span key={i}></span>
            ))}
          {Array(totalDays)
            .fill(null)
            .map((_, i) => {
              const day = i + 1;
              const isToday =
                day === today.getDate();

              return (
                <div
                  key={day}
                  className={`text-center py-1 rounded-full ${isToday ? "bg-blue-500 text-black font-semibold" : "hover:bg-black/20"
                    }`}
                >
                  {day}
                </div>
              );
            })}
        </div>

        <div className=" text-sm rounded-xl px-2 py-3 bg-gray-200 ">
          <span className="block">
            Today
          </span>
          <span className="block italic">
            No Events.
          </span>
        </div>

      </div>

      {/* RIGHT — Time widget */}
      <div className="w-1/2 p-6">
        <h2 className="text-[15px] font-semibold mb-4">Time & Clocks</h2>

        <div className="flex flex-col gap-1 text-sm">
          <div className="text-3xl font-semibold">
            {today.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </div>
          <div className="text-[16px]">
            {today.toLocaleDateString(undefined, { weekday: "long" })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DateTimePopup;
