"use client";

import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <>
      <style>{`
        .hero-wrap {
          min-height: 100vh;
          min-height: 100svh;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-anim-1 { animation: fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.05s both; }
        .hero-anim-2 { animation: fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both; }
        .hero-anim-3 { animation: fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.25s both; }
        .hero-anim-4 { animation: fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.35s both; }
      `}</style>

      <section
        id="hero"
        className="hero-wrap relative flex w-full flex-col justify-between overflow-hidden bg-[#1A0F12] text-[#FBF9F5]"
      >
        {/* Subtle radial glow + grain-like depth */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 0%, rgba(236, 41, 130, 0.14), transparent 70%), radial-gradient(ellipse 60% 50% at 85% 90%, rgba(251, 249, 245, 0.08), transparent 65%)",
          }}
        />

        {/* Hairline grid lines for editorial structure */}
        <div className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1280px] grid-cols-4 px-6 lg:grid">
          <div className="border-l border-white/[0.06]" />
          <div className="border-l border-white/[0.06]" />
          <div className="border-l border-white/[0.06]" />
          <div className="border-l border-r border-white/[0.06]" />
        </div>

        {/* TOP SPACER FOR FIXED HEADER */}
        <div className="h-[72px] shrink-0" />

        {/* MAIN CENTER CONTENT */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-6 py-12 md:px-10">
          <div className="hero-anim-1 mb-7 flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-white/80 backdrop-blur-sm">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              Available for new projects
            </span>
          </div>

          <h1
            className="hero-anim-2 max-w-[1050px] text-[44px] leading-[0.98] tracking-[-0.02em] sm:text-[64px] md:text-[84px] lg:text-[104px]"
            style={{ fontFamily: "var(--font-dm-serif), serif" }}
          >
            Websites built to{" "}
            <span className="relative inline-block italic text-[#F5E6EB]">
              grow
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full text-[#EC2982]"
                viewBox="0 0 200 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9C50 2 150 2 198 8"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            your business.
          </h1>

          <div className="hero-anim-3 mt-8 flex max-w-[980px] flex-col justify-between gap-8 md:mt-10 md:flex-row md:items-end">
            <p
              className="max-w-[460px] text-[15px] leading-[1.75] text-white/70 md:text-[17px]"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              I&apos;m Boluwatife Daniel — a web developer crafting fast, high-converting websites and online stores for ambitious businesses.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#FBF9F5] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1A0F12] transition-all hover:bg-white hover:shadow-[0_0_30px_rgba(251,249,245,0.2)]"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Start a project
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm transition-colors hover:border-white/40 hover:bg-white/[0.08]"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                View selected work
              </Link>
            </div>
          </div>
        </div>

        {/* BOTTOM METADATA BAR */}
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pb-6 md:px-10 md:pb-8">
          <div className="hero-anim-4 grid grid-cols-2 gap-6 border-t border-white/10 pt-5 sm:grid-cols-4 md:gap-8">
            <div>
              <p
                className="text-[10px] uppercase tracking-[0.22em] text-white/40"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Focus
              </p>
              <p
                className="mt-1 text-[13px] text-white/85"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Business Sites & Stores
              </p>
            </div>

            <div>
              <p
                className="text-[10px] uppercase tracking-[0.22em] text-white/40"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Stack
              </p>
              <p
                className="mt-1 text-[13px] text-white/85"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Next.js · React · TypeScript
              </p>
            </div>

            <div>
              <p
                className="text-[10px] uppercase tracking-[0.22em] text-white/40"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Performance
              </p>
              <p
                className="mt-1 text-[13px] text-white/85"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Fast, mobile-first, SEO-ready
              </p>
            </div>

            <div>
              <p
                className="text-[10px] uppercase tracking-[0.22em] text-white/40"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Delivery
              </p>
              <p
                className="mt-1 text-[13px] text-white/85"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Worldwide · Remote
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
