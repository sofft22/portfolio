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
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.06); }
        }
        .hero-a1 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.05s both; }
        .hero-a2 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.18s both; }
        .hero-a3 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.30s both; }
        .hero-aurora { animation: slowPulse 9s ease-in-out infinite; }

        .hero-headline {
          font-family: var(--font-dm-serif), serif;
          font-weight: 700;
          -webkit-text-stroke: 1.5px currentColor;
          paint-order: stroke fill;
          transform: scaleY(1.05);
          transform-origin: left center;
        }
        @media (max-width: 640px) {
          .hero-headline {
            -webkit-text-stroke: 1px currentColor;
            transform: scaleY(1.04);
            transform-origin: center center;
          }
        }
      `}</style>

      <section
        id="hero"
        className="relative flex w-full flex-col justify-center overflow-hidden bg-[#FCFAF7] text-[#2C1A1D] transition-colors duration-300 dark:min-h-[100svh] dark:bg-[#180B08] dark:text-[#FBF9F5] lg:min-h-[100svh]"
      >
        {/* Animated warm aurora glow — much softer in light mode */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="hero-aurora absolute -left-32 -top-32 h-[460px] w-[460px] rounded-full bg-[#C8502D]/[0.07] blur-[120px] dark:bg-[#E06A43]/20" />
          <div className="hero-aurora absolute -bottom-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#C8502D]/[0.05] blur-[130px] dark:bg-[#C8502D]/16" />
        </div>

        {/* Grain texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.02] dark:opacity-[0.04]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Subtle vertical editorial grid lines (desktop only) */}
        <div className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1320px] grid-cols-4 px-6 lg:grid">
          <div className="border-l border-[#2C1A1D]/[0.04] dark:border-white/[0.04]" />
          <div className="border-l border-[#2C1A1D]/[0.04] dark:border-white/[0.04]" />
          <div className="border-l border-[#2C1A1D]/[0.04] dark:border-white/[0.04]" />
          <div className="border-l border-r border-[#2C1A1D]/[0.04] dark:border-white/[0.04]" />
        </div>

        {/* Top spacer for fixed header */}
        <div className="h-[64px] shrink-0 md:h-[72px]" />

        {/* MAIN CONTENT */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col items-center justify-center px-5 py-8 text-center md:px-10 md:py-12 lg:items-start lg:text-left">
          
          <h1 className="hero-headline hero-a1 max-w-[1050px] text-[46px] leading-[1.0] tracking-[-0.02em] text-[#2C1A1D] sm:text-[68px] md:text-[92px] xl:text-[112px] dark:text-[#FBF9F5]">
            Websites built
            <br />
            to{" "}
            <span className="relative inline-block italic text-[#B84A28] dark:text-[#F4D8CE]">
              grow
              <svg
                className="absolute -bottom-2 left-0 h-2.5 w-full text-[#C8502D] dark:text-[#E06A43]"
                viewBox="0 0 200 10"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 7C48 2 152 2 198 6.5"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            your
            <br />
            business.
          </h1>

          <p
            className="hero-a2 mx-auto mt-6 max-w-[500px] text-[15px] font-medium leading-[1.65] text-[#2C1A1D]/75 md:mt-8 md:text-[17px] lg:mx-0 dark:text-white/80"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            I&apos;m{" "}
            <span className="font-bold text-[#2C1A1D] dark:text-white">
              SoftDev
            </span>{" "}
            — I build websites that make your business look serious, load fast, and bring in paying customers.
          </p>

          {/* SMART SIDE-BY-SIDE CTAS */}
          <div className="hero-a3 mt-7 flex w-full max-w-[420px] flex-row items-stretch justify-center gap-2.5 sm:max-w-none sm:gap-4 md:mt-10 lg:justify-start">
            <Link
              href="#contact"
              className="group inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#2C1A1D] px-4 py-3.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FBF9F5] transition-all hover:bg-[#1F1315] hover:shadow-[0_10px_30px_rgba(44,26,29,0.22)] sm:flex-none sm:px-8 sm:py-4 sm:text-[11px] sm:tracking-[0.18em] dark:bg-[#FBF9F5] dark:text-[#180B08] dark:hover:bg-white dark:hover:shadow-[0_0_35px_rgba(251,249,245,0.25)]"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              <span className="sm:hidden">Start Project</span>
              <span className="hidden sm:inline">Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="#work"
              className="group inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#2C1A1D]/25 bg-white/60 px-4 py-3.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#2C1A1D] backdrop-blur-sm transition-colors hover:border-[#2C1A1D]/50 hover:bg-white sm:flex-none sm:px-8 sm:py-4 sm:text-[11px] sm:tracking-[0.18em] dark:border-white/25 dark:bg-white/[0.04] dark:text-white/90 dark:hover:border-white/50 dark:hover:bg-white/[0.1]"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              <span className="sm:hidden">See Work</span>
              <span className="hidden sm:inline">View Selected Work</span>
            </Link>
          </div>
        </div>

        <div className="h-6 shrink-0 md:h-10" />
      </section>
    </>
  );
}
