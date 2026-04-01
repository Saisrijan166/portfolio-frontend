"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useModalProvider } from "@/components/system/modal/ModalProvider";

export default function ModalRoot({ children }: { children: React.ReactNode }) {
  const { rootId } = useModalProvider();
  const [container, setContainer] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setContainer(document.getElementById(rootId));
  }, [rootId]);

  if (!container) {
    return null;
  }

  return createPortal(children, container);
}
