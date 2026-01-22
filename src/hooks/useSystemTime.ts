// src/hooks/useSystemTime.ts
"use client";

import { useEffect, useState } from "react";

export const useSystemTime = () => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [dateTimeOpen, setDateTimeOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const now = new Date();

      const formattedDate = now.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      });

      const formattedTime = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      setDate(formattedDate);
      setTime(formattedTime);
    };

    update();
    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, []);

  return { date, time, dateTimeOpen, setDateTimeOpen};
};
