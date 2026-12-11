"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { siteConfig, whatsappHref } from "@/lib/site";
import { OPEN_CHAT_EVENT } from "./chatEvents";
import styles from "./SupportLauncher.module.css";

declare global {
  interface Window {
    tidioChatApi?: { open: () => void; show: () => void; hide: () => void };
  }
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

/**
 * Floating support launcher offering live chat (Tidio) and WhatsApp.
 * The Tidio script loads only when a visitor asks for chat, so it never slows page load.
 * WhatsApp uses a plain wa.me link, which works in mobile browsers and in-app WebViews.
 */
export function SupportLauncher() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const loaded = useRef(false);
  const tidioKey = siteConfig.support.tidioKey;
  const wa = whatsappHref();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const openChat = useCallback(() => {
    setOpen(false);
    if (!tidioKey) return;
    if (loaded.current && window.tidioChatApi) {
      window.tidioChatApi.show();
      window.tidioChatApi.open();
      return;
    }
    setLoading(true);
    document.addEventListener(
      "tidioChat-ready",
      () => {
        loaded.current = true;
        setLoading(false);
        window.tidioChatApi?.show();
        window.tidioChatApi?.open();
      },
      { once: true },
    );
    const script = document.createElement("script");
    script.src = `https://code.tidio.co/${tidioKey}.js`;
    script.async = true;
    script.onerror = () => setLoading(false);
    document.body.appendChild(script);
  }, [tidioKey]);

  // Other components (mobile menu, footer) open chat through a window event.
  useEffect(() => {
    window.addEventListener(OPEN_CHAT_EVENT, openChat);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, openChat);
  }, [openChat]);

  if (!tidioKey && !wa) return null;

  return (
    <div className={styles.root}>
      {open && (
        <div id="support-panel" role="dialog" aria-label="Contact support" className={styles.panel}>
          <p className={styles.title}>Need a hand?</p>
          {/* TODO(business): confirm support hours and typical reply time before stating them. */}
          <p className={styles.text}>Chat with our team or send us a WhatsApp message.</p>
          <div className={styles.options}>
            {tidioKey && (
              <button type="button" onClick={openChat} className={`${styles.option} ${styles.chat}`}>
                <MessageCircle size={20} aria-hidden="true" /> Start live chat
              </button>
            )}
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className={`${styles.option} ${styles.whatsapp}`}>
                <WhatsAppIcon /> Message on WhatsApp
              </a>
            )}
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="support-panel"
        aria-label={open ? "Close support options" : "Help: contact support"}
        className={styles.launcher}
      >
        {loading ? (
          <span className={styles.spinner} aria-hidden="true" />
        ) : open ? (
          <X size={22} aria-hidden="true" />
        ) : (
          <MessageCircle size={22} aria-hidden="true" />
        )}
        <span className={styles.launcherLabel} aria-hidden="true">
          {open ? "Close" : "Help"}
        </span>
      </button>
    </div>
  );
}
