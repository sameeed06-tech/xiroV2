import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { primaryCta, primaryNav } from "@/lib/site";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Logo />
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
      </Container>
    </header>
  );
}
