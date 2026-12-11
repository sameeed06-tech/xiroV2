import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { footerNav, siteConfig, whatsappHref } from "@/lib/site";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

export function Footer() {
  const wa = whatsappHref();
  return (
    <footer className={styles.footer}>
      <Container className={styles.top}>
        <div className={styles.brand}>
          <Logo />
          {/* TODO(business): confirm final brand description. */}
          <p className={styles.description}>
            Streaming TV for the UK, with live channels, catch-up and in-app recording on the devices you already use.
          </p>
          {wa && (
            <a className={styles.contact} href={wa} target="_blank" rel="noopener noreferrer">
              Message us on WhatsApp
            </a>
          )}
        </div>
        {footerNav.map((group) => (
          <nav key={group.title} aria-labelledby={`footer-${group.title}`} className={styles.group}>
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
      </Container>
      <div className={styles.bottom}>
        <Container className={styles.bottomInner}>
          <p className={styles.legal}>
            © {siteConfig.copyrightYear} {siteConfig.name}. {siteConfig.legalName}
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
        </Container>
      </div>
    </footer>
  );
}
