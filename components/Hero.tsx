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
        {/* Optional background image — drop your photo in /public/hero.jpg or remove this block */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hero.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-70"
          />
        </div>

        {/* OVERLAY */}
        <div className="absolute inset-0 z-10 bg-black/45" />

        {/* CONTENT */}
        <div className="relative z-20 mx-auto max-w-[900px] px-6 text-center text-white">
          <p
            className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/70"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Web Developer
          </p>

          <h1
            className="text-[48px] leading-[1.05] md:text-[80px]"
            style={{ fontFamily: "var(--font-dm-serif), serif", textShadow: "0 4px 20px rgba(0,0,0,0.2)" }}
          >
            I build fast, modern <br className="hidden md:block" />
            web experiences.
          </h1>

          <p
            className="mx-auto mt-6 max-w-[520px] text-[14px] leading-relaxed text-white/80 md:text-[16px]"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            Full-stack developer focused on Next.js, React, TypeScript and Tailwind — turning ideas into clean, reliable products.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="#projects"
              className="rounded-full bg-[#FBF9F5] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2C1A1D] transition-transform hover:scale-105"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              View Work
            </Link>
            <Link
              href="#contact"
              className="rounded-full border border-white/40 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
