import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const metadata = pageMetadata({ path: "/" });

/**
 * Phase 1 placeholder. The full homepage is built in Phase 2 after the foundation is reviewed.
 */
export default function HomePage() {
  return (
    <Section aurora labelledBy="home-title" className={styles.hero}>
      <p className={styles.eyebrow}>XiroTV</p>
      <h1 id="home-title" className={styles.title}>
        Streaming TV for the UK, <span className="text-gradient">coming soon</span>
      </h1>
      <p className={styles.lead}>
        Live channels, catch-up and in-app recording on the devices you already use. Our full website is on the way.
      </p>
      <div className={styles.actions}>
        <Button href="/help" variant="secondary" size="lg">
          Visit the help centre
        </Button>
      </div>
    </Section>
  );
}
