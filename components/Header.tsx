"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Sun, Moon, ArrowUpRight } from "lucide-react";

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
  const [scrolled, setScrolled] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [heroHeight, setHeroHeight] = useState(0);

  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const measure = () => {
      const el = document.getElementById("hero");
      if (el) setHeroHeight(el.offsetHeight);
      else setHeroHeight(0);
    };
    setTimeout(measure, 100);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const diff = y - lastY.current;
        setScrolled(y);

        if (y > 50 && diff > 5) setHidden(true);
        else if (diff < -5 || y <= 50) setHidden(false);

        lastY.current = y;
        ticking.current = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Only transparent while sitting on top of the Hero
  const overHero = heroHeight > 0 && scrolled < heroHeight - 40;
  const isDark = mounted && theme === "dark";

  // Over hero: text color follows the hero background (cream on dark, chocolate on light)
  // Scrolled: follows normal theme text
  const headerTextClass = overHero
    ? isDark
      ? "text-[#FBF9F5]"
      : "text-[#2C1A1D]"
    : "text-text";

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-[background-color,border-color,transform] duration-300 ease-out ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
        style={{
          backgroundColor: overHero ? "transparent" : "var(--bg)",
          borderBottom: overHero ? "1px solid transparent" : "1px solid var(--line)",
        }}
      >
        {/* DESKTOP */}
        <div className="mx-auto hidden h-[72px] w-full max-w-[1320px] grid-cols-3 items-center px-8 lg:grid">
          <Link href="/" className="flex items-center gap-2">
            <span
              className={`text-[15px] font-bold uppercase leading-none tracking-[0.18em] ${headerTextClass}`}
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Boluwatife<span className="text-accent">.</span>
            </span>
          </Link>

          <nav className="flex items-center justify-center gap-8">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-[11px] font-medium uppercase tracking-[0.16em] transition-opacity duration-200 hover:opacity-60 ${headerTextClass}`}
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
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                overHero
                  ? isDark
                    ? "border-white/20 text-white hover:bg-white/10"
                    : "border-[#2C1A1D]/20 text-[#2C1A1D] hover:bg-[#2C1A1D]/5"
                  : "border-line text-text hover:bg-accent-soft"
              }`}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href="#contact"
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] transition-all ${
                overHero
                  ? isDark
                    ? "bg-[#FBF9F5] text-[#1A0C09] hover:bg-white"
                    : "bg-[#2C1A1D] text-[#FBF9F5] hover:bg-[#1F1315]"
                  : "bg-accent text-[#FBF9F5] hover:bg-accent-bright"
              }`}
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
            className={`-ml-2 flex h-10 w-10 items-center justify-center ${headerTextClass}`}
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

          <Link
            href="/"
            className={`text-[14px] font-bold uppercase tracking-[0.18em] ${headerTextClass}`}
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Boluwatife<span className="text-accent">.</span>
          </Link>

          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Toggle theme"
            className={`flex h-9 w-9 items-center justify-center rounded-full border ${
              overHero
                ? isDark
                  ? "border-white/20 text-white"
                  : "border-[#2C1A1D]/20 text-[#2C1A1D]"
                : "border-line text-text"
            }`}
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
