"use client";

import { ChevronRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { whatsappHref, type NavItem } from "@/lib/site";
import { openLiveChat } from "@/components/support/chatEvents";
import { NavLink } from "./NavLink";
import styles from "./MobileMenuPanel.module.css";

type MobileMenuPanelProps = {
  items: NavItem[];
  cta: NavItem;
  onNavigate?: () => void;
};

/** Contents of the mobile menu. Kept separate so /design-preview can show it statically. */
export function MobileMenuPanel({ items, cta, onNavigate }: MobileMenuPanelProps) {
  const wa = whatsappHref();
  return (
    <div className={styles.panel}>
      <nav aria-label="Mobile">
        <ul role="list" className={styles.list}>
          {items.map((item) => (
            <li key={item.href}>
              <NavLink href={item.href} className={styles.link} onNavigate={onNavigate}>
                <span>{item.label}</span>
                <ChevronRight size={18} aria-hidden="true" className={styles.chevron} />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.actions}>
        <Button href={cta.href} size="lg" fullWidth onClick={onNavigate}>
          {cta.label}
        </Button>
        <Button href="/account" variant="outline" size="lg" fullWidth onClick={onNavigate}>
          Sign in
        </Button>
      </div>

      <div className={styles.support}>
        <p className={styles.supportTitle}>Need help?</p>
        <div className={styles.supportRow}>
          <button
            type="button"
            className={styles.supportLink}
            onClick={() => {
              onNavigate?.();
              openLiveChat();
            }}
          >
            <MessageCircle size={18} aria-hidden="true" /> Live chat
          </button>
          {wa && (
            <a className={styles.supportLink} href={wa} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z" />
              </svg>
              WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
