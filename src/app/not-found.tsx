import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Section lighting="hero" spacing="lg" containerSize="md" labelledBy="nf-title">
      <p className={styles.code}>404</p>
      <h1 id="nf-title">This page isn&apos;t available yet</h1>
      <p className={styles.text}>It may still be in development, or the link may have changed.</p>
      <div className={styles.actions}>
        <Button href="/" size="lg">
          Back to home
        </Button>
      </div>
    </Section>
  );
}
