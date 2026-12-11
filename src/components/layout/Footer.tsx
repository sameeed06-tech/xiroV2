import Link from "next/link";
import { ArrowUp, MessageCircle } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ChatButton } from "@/components/support/ChatButton";
import { footerNav, siteConfig, whatsappHref } from "@/lib/site";
import styles from "./Footer.module.css";

function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

export function Footer() {
  const wa = whatsappHref();
  return (
    <footer className={styles.footer}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.container}>
        {/* Support CTA panel */}
        <section className={styles.cta} aria-labelledby="footer-support-title">
          <div className={styles.ctaGlow} aria-hidden="true" />
          <p className={styles.ctaBadge}>
            <MessageCircle size={14} aria-hidden="true" /> Support
          </p>
          <h2 id="footer-support-title" className={styles.ctaTitle}>
            Questions before you start? <span className={styles.gradient}>Talk to our team.</span>
          </h2>
          {/* TODO(business): add support hours and typical reply time once confirmed. */}
          <p className={styles.ctaText}>Message us on live chat or WhatsApp and a member of the team will reply.</p>
          <div className={styles.ctaActions}>
            <ChatButton className={`${styles.supportBtn} ${styles.chat}`}>
              <MessageCircle size={18} aria-hidden="true" /> Start live chat
            </ChatButton>
            {wa && (
              <a className={`${styles.supportBtn} ${styles.whatsapp}`} href={wa} target="_blank" rel="noopener noreferrer">
                <WhatsAppGlyph /> WhatsApp us
              </a>
            )}
          </div>
        </section>

        <div className={styles.main}>
          <div className={styles.brand}>
            <Logo idPrefix="ftr" size="lg" />
            <p className={styles.description}>{siteConfig.brandDescription}</p>
            <dl className={styles.company}>
              <div>
                <dt>Company</dt>
                <dd className={styles.placeholder}>{siteConfig.legalName}</dd>
              </div>
              <div>
                <dt>Company no.</dt>
                <dd className={styles.placeholder}>{siteConfig.companyNumber}</dd>
              </div>
            </dl>
          </div>
          <div className={styles.columns}>
            {footerNav.map((group) => (
              <nav key={group.title} aria-labelledby={`footer-${group.title}`}>
                <h2 id={`footer-${group.title}`} className={styles.heading}>
                  {group.title}
                </h2>
                <ul role="list" className={styles.list}>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={styles.link}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.legal}>
            © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
          {siteConfig.social.length > 0 && (
            <ul role="list" className={styles.social}>
              {siteConfig.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <a href="#main" className={styles.top}>
            Back to top <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className={styles.watermark} aria-hidden="true">
        XiroTV
      </div>
    </footer>
  );
}
