import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { primaryCta, primaryNav } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";
import styles from "./Header.module.css";

/** Site header: logo, centred primary navigation, account actions and the mobile menu (below 1024px). */
export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Logo idPrefix="hdr" />
        <nav aria-label="Main" className={styles.desktopNav}>
          <ul role="list" className={styles.navList}>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} className={styles.navLink}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.actions}>
          {/* TODO(phase: accounts): point to the real sign-in route once authentication exists. */}
          <Button href="/account" variant="ghost" className={styles.signIn}>
            Sign in
          </Button>
          <Button href={primaryCta.href} className={styles.cta}>
            {primaryCta.label}
          </Button>
          <MobileMenu items={primaryNav} cta={primaryCta} />
        </div>
      </div>
    </header>
  );
}
