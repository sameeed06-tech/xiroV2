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
    <Section aurora containerSize="md" labelledBy="nf-title">
      <h1 id="nf-title">Page not found</h1>
      <p className={styles.text}>
        This page doesn&apos;t exist yet, or it has moved.
      </p>
      <div className={styles.actions}>
        <Button href="/" size="lg">
          Back to home
        </Button>
      </div>
    </Section>
  );
}
