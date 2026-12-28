"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slowPulse {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 0.75; transform: scale(1.06); }
        }
        .hero-a1 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.05s both; }
        .hero-a2 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.18s both; }
        .hero-a3 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.30s both; }
        .hero-a4 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.42s both; }
        .hero-aurora { animation: slowPulse 9s ease-in-out infinite; }
      `}</style>

      <section
        id="hero"
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#F6F1E9] text-[#2C1A1D] transition-colors duration-300 dark:bg-[#180B08] dark:text-[#FBF9F5]"
      >
        {/* Animated warm aurora glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="hero-aurora absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full bg-[#C8502D]/15 blur-[120px] dark:bg-[#E06A43]/20" />
          <div className="hero-aurora absolute -bottom-40 right-[-10%] h-[460px] w-[460px] rounded-full bg-[#C8502D]/10 blur-[130px] dark:bg-[#C8502D]/16" />
        </div>

        {/* Grain texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Subtle vertical editorial grid lines */}
        <div className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1320px] grid-cols-4 px-6 lg:grid">
          <div className="border-l border-[#2C1A1D]/[0.04] dark:border-white/[0.04]" />
          <div className="border-l border-[#2C1A1D]/[0.04] dark:border-white/[0.04]" />
          <div className="border-l border-[#2C1A1D]/[0.04] dark:border-white/[0.04]" />
          <div className="border-l border-r border-[#2C1A1D]/[0.04] dark:border-white/[0.04]" />
        </div>

        {/* Top spacer for fixed header */}
        <div className="h-[72px] shrink-0" />

        {/* MAIN CONTENT — FULL WIDTH EDITORIAL */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-6 py-10 md:px-10">
          
          <h1
            className="hero-a1 max-w-[1100px] text-[52px] font-bold leading-[0.94] tracking-[-0.03em] text-[#2C1A1D] sm:text-[72px] md:text-[92px] xl:text-[112px] dark:text-[#FBF9F5]"
            style={{ fontFamily: "var(--font-dm-serif), serif" }}
          >
            Websites built
            <br />
            to{" "}
            <span className="relative inline-block italic text-[#B84A28] dark:text-[#F4D8CE]">
              grow
              <svg
                className="absolute -bottom-3 left-0 h-3 w-full text-[#C8502D] dark:text-[#E06A43]"
                viewBox="0 0 200 10"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 7C48 2 152 2 198 6.5"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            your
            <br />
            business.
          </h1>

          <p
            className="hero-a2 mt-8 max-w-[520px] text-[16px] font-medium leading-[1.7] text-[#2C1A1D]/80 md:text-[18px] dark:text-white/80"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            I&apos;m{" "}
            <span className="font-bold text-[#2C1A1D] dark:text-white">
              SoftDev
            </span>{" "}
            — a web developer designing and building fast, high-converting websites and online stores for ambitious brands.
          </p>

          {/* TWO CTAS SIDE BY SIDE ON ALL SCREENS */}
          <div className="hero-a3 mt-10 flex flex-row flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="#contact"
              className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#2C1A1D] px-5 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FBF9F5] transition-all hover:bg-[#1F1315] hover:shadow-[0_10px_30px_rgba(44,26,29,0.25)] sm:flex-none sm:px-8 sm:text-[11px] dark:bg-[#FBF9F5] dark:text-[#180B08] dark:hover:bg-white dark:hover:shadow-[0_0_35px_rgba(251,249,245,0.25)]"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="#work"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#2C1A1D]/25 bg-white/50 px-5 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#2C1A1D] backdrop-blur-sm transition-colors hover:border-[#2C1A1D]/50 hover:bg-white sm:flex-none sm:px-8 sm:text-[11px] dark:border-white/25 dark:bg-white/[0.04] dark:text-white/90 dark:hover:border-white/50 dark:hover:bg-white/[0.1]"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              View Selected Work
            </Link>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 pb-6 md:px-10 md:pb-7">
          <div className="hero-a4 grid grid-cols-2 gap-6 border-t border-[#2C1A1D]/10 pt-5 dark:border-white/10 sm:grid-cols-4 md:gap-8">
            <div>
              <p
                className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#2C1A1D]/50 dark:text-white/45"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Focus
              </p>
              <p
                className="mt-1 text-[13px] font-medium text-[#2C1A1D]/90 dark:text-white/90"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Business Sites & Stores
              </p>
            </div>

            <div>
              <p
                className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#2C1A1D]/50 dark:text-white/45"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Stack
              </p>
              <p
                className="mt-1 text-[13px] font-medium text-[#2C1A1D]/90 dark:text-white/90"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Next.js · React · TypeScript
              </p>
            </div>

            <div>
              <p
                className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#2C1A1D]/50 dark:text-white/45"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Performance
              </p>
              <p
                className="mt-1 text-[13px] font-medium text-[#2C1A1D]/90 dark:text-white/90"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Fast, mobile-first, SEO-ready
              </p>
            </div>

            <div>
              <p
                className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#2C1A1D]/50 dark:text-white/45"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Delivery
              </p>
              <p
                className="mt-1 text-[13px] font-medium text-[#2C1A1D]/90 dark:text-white/90"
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
