"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [heroHeight, setHeroHeight] = useState(0);

  const lastY = useRef(0);
  const ticking = useRef(false);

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
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  const overHero = heroHeight > 0 && scrolled < heroHeight - 40;
  const textClass = overHero ? "text-white" : "text-[#2C1A1D]";

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-[background-color,border-color,transform,color] duration-300 ease-out ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
        style={{
          backgroundColor: overHero ? "transparent" : "#FBF9F5",
          borderBottom: overHero ? "1px solid transparent" : "1px solid rgba(44, 26, 29, 0.1)",
        }}
      >
        {/* DESKTOP */}
        <div className="mx-auto hidden h-[72px] w-full max-w-7xl grid-cols-3 items-center px-8 lg:grid">
          <Link href="/" className="flex items-center">
            <span
              className={`uppercase leading-none tracking-[0.15em] text-[18px] ${textClass}`}
              style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 600 }}
            >
              YourName
            </span>
          </Link>

          <nav className="flex items-center justify-center gap-8">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-[11px] tracking-[0.15em] uppercase transition-opacity duration-300 hover:opacity-60 ${textClass}`}
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex justify-end">
            <a
              href="https://github.com/sofft22"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-[11px] tracking-[0.15em] uppercase transition-opacity duration-300 hover:opacity-60 ${textClass}`}
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              GitHub ↗
            </a>
          </div>
        </div>

        {/* MOBILE */}
        <div className="mx-auto flex h-[56px] w-full max-w-7xl items-center justify-between px-5 lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className={`-ml-2 flex h-10 w-10 items-center justify-center ${textClass}`}
          >
            {mobileMenuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5"><path d="M6 6l12 12M18 6L6 18" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
            )}
          </button>

          <Link href="/" className={`uppercase tracking-[0.15em] text-[16px] ${textClass}`} style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 600 }}>
            YourName
          </Link>

          <div className="w-10" />
        </div>

        {/* MOBILE MENU */}
        <div
          className={`absolute left-4 right-4 top-[64px] z-50 overflow-hidden rounded-2xl bg-[#FBF9F5] shadow-2xl border border-[#2C1A1D]/10 transition-all duration-300 lg:hidden ${
            mobileMenuOpen ? "max-h-[60vh] opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <nav className="flex flex-col p-2">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-4 py-4 text-[13px] uppercase tracking-[0.1em] text-[#2C1A1D] hover:bg-[#2C1A1D]/5"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://github.com/sofft22"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl px-4 py-4 text-[13px] uppercase tracking-[0.1em] text-[#2C1A1D] hover:bg-[#2C1A1D]/5"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-30 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
