"use client";

import Link from "next/link";

export function Hero() {
  return (
    <>
      <style>{`
        .hero-section { height: 85vh; min-height: 560px; }
        @media (max-width: 768px) { .hero-section { height: 75vh; min-height: 480px; } }
      `}</style>

      <section id="hero" className="hero-section relative flex w-full items-center justify-center overflow-hidden bg-[#1F1315]">
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/45 to-[#1F1315]" />

        <div className="relative z-20 mx-auto max-w-[900px] px-6 text-center text-white">
          <p
            className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/70"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Websites for Growing Businesses
          </p>

          <h1
            className="text-[44px] leading-[1.05] md:text-[76px]"
            style={{ fontFamily: "var(--font-dm-serif), serif", textShadow: "0 4px 20px rgba(0,0,0,0.25)" }}
          >
            Your business deserves <br className="hidden md:block" />
            a website that sells.
          </h1>

          <p
            className="mx-auto mt-6 max-w-[540px] text-[14px] leading-relaxed text-white/85 md:text-[16px]"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            I design and build fast, modern websites and online stores for businesses — so you look professional, get found on Google, and turn visitors into paying customers.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="#contact"
              className="rounded-full bg-[#FBF9F5] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2C1A1D] transition-transform hover:scale-105"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              Start a Project
            </Link>
            <Link
              href="#work"
              className="rounded-full border border-white/40 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              See My Work
            </Link>
          </div>

          <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-white/50" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
            Fast · Mobile-First · Built to Convert
          </p>
        </div>
      </section>
    </>
  );
}
