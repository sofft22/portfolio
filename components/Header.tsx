"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Sun, Moon, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/Logo";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const isDark = mounted && theme === "dark";

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-40 border-b border-line bg-bg text-text transition-colors duration-300">
        {/* DESKTOP */}
        <div className="mx-auto hidden h-[72px] w-full max-w-[1320px] grid-cols-3 items-center px-8 lg:grid">
          <Link href="/" className="flex items-center gap-2.5">
            <Logo className="h-7 w-7 shrink-0 rounded-[8px]" />
            <span
              className="text-[15px] font-bold uppercase leading-none tracking-[0.18em] text-text"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              SoftDev<span className="text-accent">.</span>
            </span>
          </Link>

          <nav className="flex items-center justify-center gap-8">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[11px] font-medium uppercase tracking-[0.16em] text-text transition-opacity duration-200 hover:opacity-60"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-4">
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-text transition-colors hover:bg-accent-soft"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FBF9F5] transition-all hover:bg-accent-bright"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Start a Project
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* MOBILE */}
        <div className="mx-auto flex h-[60px] w-full max-w-[1320px] items-center justify-between px-5 lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="-ml-2 flex h-10 w-10 items-center justify-center text-text"
          >
            {mobileMenuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>

          <Link href="/" className="flex items-center gap-2">
            <Logo className="h-6 w-6 shrink-0 rounded-[7px]" />
            <span
              className="text-[14px] font-bold uppercase tracking-[0.18em] text-text"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              SoftDev<span className="text-accent">.</span>
            </span>
          </Link>

          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-text"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`absolute left-4 right-4 top-[68px] z-50 overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl transition-all duration-300 lg:hidden ${
            mobileMenuOpen
              ? "max-h-[65vh] opacity-100 translate-y-0"
              : "max-h-0 opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <nav className="flex flex-col p-2">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-4 py-4 text-[13px] uppercase tracking-[0.12em] text-text transition-colors hover:bg-accent-soft"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 flex items-center justify-between rounded-xl bg-accent px-4 py-4 text-[12px] font-bold uppercase tracking-[0.14em] text-[#FBF9F5]"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Start a Project <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-30 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
