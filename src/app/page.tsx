import Link from "next/link";
import {
  CalendarDays,
  CircleDot,
  History,
  MonitorSmartphone,
  Radio,
  Trophy,
  Tv,
  LifeBuoy,
  ArrowRight,
  Check,
} from "lucide-react";
import { HeroScene } from "@/components/illustrations/HeroScene";
import { Reveal } from "@/components/marketing/Reveal";

const intents = [
  { icon: Tv, title: "Choose a plan", text: "Compare screens, recording and catch-up.", href: "/plans" },
  { icon: Trophy, title: "Football on TV today", text: "Kick-off times and where every match is shown.", href: "/football-on-tv-today" },
  { icon: MonitorSmartphone, title: "Set up your device", text: "Step-by-step guides for TVs, sticks and phones.", href: "/devices" },
  { icon: LifeBuoy, title: "Get help", text: "Fixes for playback, sign-in and buffering.", href: "/help" },
];

const features = [
  {
    icon: Radio,
    title: "Live TV",
    text: "UK and international channels, all fully licensed.",
    href: "/channels",
  },
  {
    icon: History,
    title: "Catch-up",
    text: "Missed it? Go back on selected UK channels, or restart a show that has already begun.",
    href: "/features/catch-up",
  },
  {
    icon: CircleDot,
    title: "Record any channel",
    text: "Tap record on whatever you are watching and it is saved to your cloud library.",
    href: "/features/recording",
  },
  {
    icon: CalendarDays,
    title: "7-day TV guide",
    text: "See what's on now and next, set reminders and jump straight to the channel.",
    href: "/tv-guide",
  },
];

const steps = [
  { title: "Pick your plan", text: "Choose how many screens you need. No contract, cancel any time." },
  { title: "Install the app", text: "Download Xirotv on your TV, streaming stick, phone or computer." },
  { title: "Start watching", text: "Sign in and you're live in seconds, with catch-up and recording ready." },
];

const devices = ["Fire TV", "Android TV", "Apple TV", "Samsung", "LG", "iPhone and iPad", "Android", "Windows and Mac"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-40 h-[480px] bg-[radial-gradient(ellipse_at_top,rgba(108,75,255,0.35),transparent_60%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-2 lg:pt-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 text-xs text-muted">
              <span className="live-dot h-2 w-2 rounded-full bg-live" aria-hidden="true" />
              Live TV, catch-up and recording in one app
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Watch live UK TV <span className="text-accent">your way</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Fully licensed channels on every screen you own. Pause the match, catch up on the shows you missed, and
              record anything you are watching.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/plans"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white shadow-[0_0_32px_-8px_var(--primary-glow)] transition hover:brightness-110"
              >
                See plans <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href="/channels"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-semibold text-text transition hover:bg-surface"
              >
                Browse channels
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {["No contract", "UK support team", "Every major device"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check size={16} className="text-accent" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <HeroScene className="mx-auto w-full max-w-xl" />
        </div>
      </section>

      {/* Intent tiles */}
      <section aria-labelledby="intents-title" className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="intents-title" className="sr-only">
          What are you looking for?
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {intents.map((item, i) => (
            <Reveal key={item.href} delay={i * 0.06}>
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-5 transition hover:-translate-y-1 hover:border-primary/60"
              >
                <item.icon className="text-accent" size={26} aria-hidden="true" />
                <span className="mt-4 font-display text-lg font-semibold">{item.title}</span>
                <span className="mt-1 text-sm text-muted">{item.text}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-text/90 group-hover:text-accent">
                  Go <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Features */}
      <section aria-labelledby="features-title" className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <Reveal>
          <h2 id="features-title" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Everything you need to never miss a moment
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            One app for live channels, catch-up and your own recordings, on several screens at once, depending on
            your plan.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <Link
                href={f.href}
                className="flex h-full gap-5 rounded-2xl border border-border bg-gradient-to-br from-surface to-surface-2/60 p-6 transition hover:border-primary/60"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary-glow">
                  <f.icon size={24} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-xl font-semibold">{f.title}</span>
                  <span className="mt-2 block text-muted">{f.text}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-title" className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <Reveal>
          <h2 id="how-title" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Up and running in three steps
          </h2>
        </Reveal>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <li className="h-full rounded-2xl border border-border bg-surface p-6">
                <span className="font-display text-4xl font-semibold text-primary-glow">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Devices */}
      <section aria-labelledby="devices-title" className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <Reveal className="rounded-3xl border border-border bg-surface p-8 sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 id="devices-title" className="font-display text-2xl font-semibold sm:text-3xl">
                Works on the screens you already own
              </h2>
              <p className="mt-2 text-muted">Clear setup guides for every device, with screenshots.</p>
            </div>
            <Link href="/devices" className="inline-flex items-center gap-1 font-semibold text-accent">
              All device guides <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-3">
            {devices.map((d) => (
              <li key={d} className="rounded-full border border-border bg-bg px-4 py-2 text-sm text-text/90">
                {d}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-[#3a22b8] p-10 text-center sm:p-14">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">Ready when kick-off is</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">
            Choose a plan in a minute and start watching on your TV tonight.
          </p>
          <Link
            href="/plans"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-semibold text-bg transition hover:bg-white/90"
          >
            See plans <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
