import { CalendarClock, CircleDot, History, MessageCircle, Tv } from "lucide-react";
import { DeviceShowcase } from "@/components/illustrations/DeviceShowcase";
import { ChatButton } from "@/components/support/ChatButton";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";
import { whatsappHref } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = pageMetadata({ path: "/" });

/**
 * Planned service features. TODO(business): each stays labelled "Planned" until the feature
 * and its distribution rights are confirmed. Do not reword these as confirmed claims.
 */
const planned = [
  {
    icon: Tv,
    title: "Live TV with a programme guide",
    text: "Browse what is on now and next from one guide.",
    status: "planned",
  },
  {
    icon: History,
    title: "Catch-up on selected UK channels",
    text: "Watch recent programmes again on channels that support it.",
    status: "planned",
  },
  {
    icon: CircleDot,
    title: "Record while you watch",
    text: "Save a programme from the player in the XiroTV app.",
    status: "planned",
  },
  {
    icon: MessageCircle,
    title: "Help from a real team",
    text: "Ask us anything on live chat or WhatsApp.",
    status: "available",
  },
] as const;

/**
 * Phase 1 holding page. The full homepage is built in Phase 2 after the foundation is approved.
 * It makes no claims about channels, devices or availability; planned features are labelled as such.
 */
export default function HomePage() {
  const wa = whatsappHref();
  return (
    <>
      <Section lighting="grid" spacing="lg" labelledBy="home-title" className={styles.hero}>
        <div className={styles.layout}>
          <div className={styles.copy}>
            <p className={styles.badge}>
              <span className={styles.dot} aria-hidden="true" /> New website in development
            </p>
            <h1 id="home-title" className={styles.title}>
              Streaming TV for the UK, <span className={styles.gradient}>reimagined.</span>
            </h1>
            {/* TODO(business): replace with the confirmed service description in Phase 2. */}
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
            <p className={styles.note}>
              <CalendarClock size={16} aria-hidden="true" /> Plans, channels and features will be published here once
              confirmed.
            </p>
          </div>
          <div className={styles.visual}>
            <DeviceShowcase className={styles.showcase} />
          </div>
        </div>
      </Section>

      <Section tone="light" labelledBy="planned-title" className={styles.planned}>
        <div className={styles.plannedHead}>
          <p className={styles.eyebrow}>In development</p>
          <h2 id="planned-title" className={styles.plannedTitle}>
            What we are building
          </h2>
          <p className={styles.plannedLead}>
            Features marked Planned are not live yet. Details and availability will be confirmed before launch.
          </p>
        </div>
        <ul role="list" className={styles.plannedGrid}>
          {planned.map(({ icon: Icon, title, text, status }) => (
            <li key={title}>
              <Card variant="raised" className={styles.plannedCard}>
                <div className={styles.cardTop}>
                  <span className={styles.icon} aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span className={status === "planned" ? styles.tagPlanned : styles.tagLive}>
                    {status === "planned" ? "Planned" : "Available now"}
                  </span>
                </div>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardText}>{text}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
