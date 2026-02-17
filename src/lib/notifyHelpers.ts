// src/lib/notifyHelpers.ts

import { useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";
import { useTipStore } from "@/store/useTipStore";

const DEFAULT_TIP_DURATION = 3500;

export function showFirstTimeTip(
  id: string,
  message: string,
  options?: {
    duration?: number;
    delay?: number;
    priority?: "low" | "normal" | "high";
  }
) {
  const tipStore = useTipStore.getState();
  const notify = useGlobalNotifyStore.getState();

  if (tipStore.hasSeen(id)) return;

  const showTip = () => {
    notify.show({
      id: `tip-${id}`,
      message,
      type: "tip",
      duration: options?.duration ?? DEFAULT_TIP_DURATION,
      priority: options?.priority,
    });

    tipStore.markSeen(id);
  };

  if (options?.delay) {
    notify.showDelayed(
      {
        id: `tip-${id}`,
        message,
        type: "tip",
        duration: options?.duration ?? DEFAULT_TIP_DURATION,
        priority: options?.priority,
      },
      options.delay
    );

    tipStore.markSeen(id);
  } else {
    showTip();
  }
}
