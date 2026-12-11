"use client";

import type { ReactNode } from "react";
import { openLiveChat } from "./chatEvents";

/** A button that opens the live chat from anywhere on the page. */
export function ChatButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={openLiveChat}>
      {children}
    </button>
  );
}
