// src/hooks/useSystemTime.ts
"use client";

import { useEffect, useState } from "react";

export const useSystemTime = () => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [dayDate, setDayDate] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();

      const formattedDate = now.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      });

      const formattedDayDate = now.toLocaleDateString(undefined, {
        weekday: "long",
        month: "short",
        day: "numeric",
      });

      const formattedTime = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      setDate(formattedDate);
      setDayDate(formattedDayDate);
      setTime(formattedTime);
    };

    update();
    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, []);

  return { date, dayDate, time, ready: !!time && !!dayDate, };
};
