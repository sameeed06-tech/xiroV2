import { MessageCircle } from "lucide-react";
import { ScreenMockup } from "@/components/illustrations/ScreenMockup";
import { ChatButton } from "@/components/support/ChatButton";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";
import { whatsappHref } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = pageMetadata({ path: "/" });

/**
 * Phase 1 holding page. The full homepage is built in Phase 2 after the foundation is approved.
 * It deliberately makes no claims about channels, features or availability.
 */
export default function HomePage() {
  const wa = whatsappHref();
  return (
    <Section lighting="grid" spacing="lg" labelledBy="home-title" className={styles.hero}>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.badge}>
            <span className={styles.dot} aria-hidden="true" /> New website in development
          </p>
          <h1 id="home-title" className={styles.title}>
            Streaming TV for the UK, <span className="text-gradient">reimagined.</span>
          </h1>
          {/* TODO(business): replace with confirmed service description in Phase 2. */}
          <p className={styles.lead}>
            We are building the new XiroTV website. Until it launches, our team is happy to help on live chat or
            WhatsApp.
          </p>
          <div className={styles.actions}>
            {wa && (
              <Button href={wa} external size="lg">
                Message us on WhatsApp
              </Button>
            )}
            <ChatButton className={styles.chatBtn}>
              <MessageCircle size={18} aria-hidden="true" /> Start live chat
            </ChatButton>
          </div>
        </div>
        <div className={styles.visual}>
          <ScreenMockup className={styles.mockup} />
        </div>
      </div>
    </Section>
  );
}
