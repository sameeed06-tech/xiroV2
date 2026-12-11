"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { site } from "@/lib/site";

declare global {
  interface Window {
    tidioChatApi?: {
      open: () => void;
      show: () => void;
      hide: () => void;
      on: (event: string, cb: () => void) => void;
      messageFromVisitor?: (msg: string) => void;
    };
  }
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

/**
 * Floating support launcher. Shows WhatsApp and live chat (Tidio).
 * The Tidio script is only loaded when the visitor asks for chat, so it never
 * affects page load performance.
 */
export function SupportLauncher({ topic }: { topic?: string }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const openChat = useCallback(() => {
    setOpen(false);
    if (!site.tidioKey) return;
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
    const s = document.createElement("script");
    s.src = `https://code.tidio.co/${site.tidioKey}.js`;
    s.async = true;
    document.body.appendChild(s);
  }, []);

  const waText = encodeURIComponent(
    topic ? `Hi Xirotv, I need help with ${topic}.` : "Hi Xirotv, I have a question.",
  );
  const waHref = site.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber.replace(/\D/g, "")}?text=${waText}`
    : undefined;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Contact support"
          className="w-72 rounded-2xl border border-border bg-surface p-4 shadow-2xl"
        >
          <p className="font-display text-base font-semibold">Need a hand?</p>
          <p className="mt-1 text-sm text-muted">Our UK team usually replies within a few minutes.</p>
          <div className="mt-4 grid gap-2">
            {site.tidioKey && (
              <button
                type="button"
                onClick={openChat}
                className="flex items-center gap-3 rounded-xl bg-primary px-4 py-3 text-left text-sm font-semibold text-white hover:brightness-110"
              >
                <MessageCircle size={20} aria-hidden="true" /> Chat with us now
              </button>
            )}
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl bg-[#1f7a4d] px-4 py-3 text-sm font-semibold text-white hover:brightness-110"
              >
                <WhatsAppIcon /> Message us on WhatsApp
              </a>
            )}
            {!site.tidioKey && !waHref && (
              <a href="/contact" className="rounded-xl bg-surface-2 px-4 py-3 text-sm font-semibold">
                Contact support
              </a>
            )}
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close support options" : "Open support options"}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-[0_8px_30px_-6px_var(--primary-glow)] transition hover:scale-105"
      >
        {loading ? (
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
        ) : open ? (
          <X size={24} />
        ) : (
          <MessageCircle size={24} />
        )}
      </button>
    </div>
  );
}
