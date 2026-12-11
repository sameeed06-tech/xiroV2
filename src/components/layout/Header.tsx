"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { mainNav } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm text-muted">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-text">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/account" className="text-sm text-muted hover:text-text">
            Sign in
          </Link>
          <Link
            href="/plans"
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white shadow-[0_0_24px_-6px_var(--primary-glow)] transition hover:brightness-110"
          >
            Start watching
          </Link>
        </div>
        <button
          type="button"
          className="rounded-md p-2 text-muted hover:text-text lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border/60 bg-bg lg:hidden">
          <ul className="flex flex-col px-4 py-3">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-md px-2 py-3 text-text hover:bg-surface"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <Link
                href="/plans"
                className="block rounded-full bg-primary px-5 py-3 text-center font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                Start watching
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
