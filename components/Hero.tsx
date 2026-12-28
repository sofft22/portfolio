"use client";

import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-a1 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.05s both; }
        .hero-a2 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.16s both; }
        .hero-a3 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.28s both; }
        .hero-a4 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.40s both; }
        .hero-a5 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.52s both; }
      `}</style>

      <section
        id="hero"
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#F6F1E9] text-[#2C1A1D] transition-colors duration-300 dark:bg-[#180B08] dark:text-[#FBF9F5]"
      >
        {/* Ambient warm glow — stronger terracotta in dark, soft peach in light */}
        <div
          className="pointer-events-none absolute inset-0 dark:hidden"
          style={{
            background:
              "radial-gradient(55% 45% at 15% 15%, rgba(200, 80, 45, 0.10), transparent 65%), radial-gradient(45% 45% at 88% 80%, rgba(44, 26, 29, 0.06), transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 hidden dark:block"
          style={{
            background:
              "radial-gradient(60% 45% at 18% 12%, rgba(224, 106, 67, 0.16), transparent 65%), radial-gradient(50% 50% at 88% 78%, rgba(200, 80, 45, 0.14), transparent 70%)",
          }}
        />

        {/* Subtle grain */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.035]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Top spacer for fixed header */}
        <div className="h-[72px] shrink-0" />

        {/* MAIN GRID */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1320px] flex-1 grid-cols-1 items-center gap-12 px-6 py-10 lg:grid-cols-12 lg:gap-10 lg:px-10">
          
          {/* LEFT COLUMN */}
          <div className="flex flex-col justify-center lg:col-span-7">
            
            {/* Status pill */}
            <div className="hero-a1 mb-7 flex items-center gap-3">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#2C1A1D]/15 bg-white/70 px-4 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#2C1A1D]/85 backdrop-blur-md dark:border-white/15 dark:bg-white/[0.04] dark:text-white/85">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Available for new projects
              </span>
              <span
                className="hidden text-[11px] uppercase tracking-[0.18em] text-[#2C1A1D]/45 sm:inline dark:text-white/40"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                / 2026
              </span>
            </div>

            {/* Headline */}
            <h1
              className="hero-a2 text-[46px] leading-[0.96] tracking-[-0.025em] text-[#2C1A1D] sm:text-[64px] md:text-[78px] xl:text-[90px] dark:text-[#FBF9F5]"
              style={{ fontFamily: "var(--font-dm-serif), serif" }}
            >
              Websites built
              <br />
              to{" "}
              <span className="relative inline-block italic text-[#B84A28] dark:text-[#F4D8CE]">
                grow
                <svg
                  className="absolute -bottom-3 left-0 h-2.5 w-full text-[#C8502D] dark:text-[#E06A43]"
                  viewBox="0 0 200 10"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 7C48 2 152 2 198 6.5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              your
              <br />
              business.
            </h1>

            {/* Subcopy */}
            <p
              className="hero-a3 mt-7 max-w-[480px] text-[15px] leading-[1.75] text-[#2C1A1D]/70 md:text-[16.5px] dark:text-white/70"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              I&apos;m <span className="font-medium text-[#2C1A1D] dark:text-white/95">Boluwatife Daniel</span> — a web developer designing and building fast, high-converting websites and online stores for ambitious brands.
            </p>

            {/* CTAs */}
            <div className="hero-a4 mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#2C1A1D] px-8 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FBF9F5] transition-all hover:bg-[#1F1315] hover:shadow-[0_10px_30px_rgba(44,26,29,0.2)] dark:bg-[#FBF9F5] dark:text-[#180B08] dark:hover:bg-white dark:hover:shadow-[0_0_35px_rgba(251,249,245,0.22)]"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-[#2C1A1D]/20 bg-white/50 px-8 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2C1A1D] backdrop-blur-sm transition-colors hover:border-[#2C1A1D]/40 hover:bg-white dark:border-white/20 dark:bg-white/[0.03] dark:text-white/90 dark:hover:border-white/40 dark:hover:bg-white/[0.08]"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                View Selected Work
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN — SHOWCASE CARD */}
          <div className="hero-a3 relative flex items-center justify-center lg:col-span-5">
            
            <div className="pointer-events-none absolute -inset-6 rounded-3xl bg-[#C8502D]/10 blur-3xl dark:bg-[#E06A43]/10" />

            <div className="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#2C1A1D]/15 bg-white/85 shadow-[0_25px_60px_rgba(44,26,29,0.12)] backdrop-blur-xl dark:border-white/15 dark:bg-[#24120E]/90 dark:shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
              
              {/* Browser Top Bar */}
              <div className="flex items-center justify-between border-b border-[#2C1A1D]/10 bg-[#2C1A1D]/[0.03] px-4 py-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C8502D]/80 dark:bg-[#E06A43]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2C1A1D]/20 dark:bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2C1A1D]/20 dark:bg-white/20" />
                </div>
                <span
                  className="rounded-md bg-[#2C1A1D]/[0.04] px-3 py-1 text-[10px] tracking-wider text-[#2C1A1D]/60 dark:bg-white/[0.05] dark:text-white/60"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  mocktopiatreats.com
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
              </div>

              {/* Card Body */}
              <div className="p-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#2C1A1D]/10 bg-[#EBE0D3] dark:border-white/10 dark:bg-[#180B08]">
                  <img
                    src="/projects/mocktopia.jpg"
                    alt="Mocktopia Treats"
                    className="h-full w-full object-cover opacity-95 transition-transform duration-700 hover:scale-105"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#FBF9F5] via-transparent to-black/5 p-5 dark:from-[#180B08] dark:via-transparent dark:to-black/20">
                    <div className="flex items-start justify-between">
                      <span
                        className="rounded-full bg-[#C8502D] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#FBF9F5] dark:bg-[#E06A43] dark:text-[#180B08]"
                        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                      >
                        Featured Build
                      </span>
                      <Sparkles className="h-4 w-4 text-[#2C1A1D]/50 dark:text-white/60" />
                    </div>
                    <div>
                      <p
                        className="text-[22px] leading-tight text-[#2C1A1D] dark:text-white"
                        style={{ fontFamily: "var(--font-dm-serif), serif" }}
                      >
                        Mocktopia Treats
                      </p>
                      <p
                        className="mt-1 text-[11px] text-[#2C1A1D]/65 dark:text-white/65"
                        style={{ fontFamily: "var(--font-inter), sans-serif" }}
                      >
                        E-Commerce · Custom Box Builder · Stripe
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom mini bar */}
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p
                      className="text-[9.5px] uppercase tracking-[0.18em] text-[#2C1A1D]/45 dark:text-white/40"
                      style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                    >
                      Live Production
                    </p>
                    <p
                      className="text-[12px] text-[#2C1A1D]/85 dark:text-white/85"
                      style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                      Online orders · 24/7
                    </p>
                  </div>
                  <a
                    href="https://mocktopiatreats.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#2C1A1D]/15 bg-[#2C1A1D]/[0.04] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#2C1A1D] transition-colors hover:bg-[#2C1A1D]/10 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/10"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    Visit <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Floating mini card */}
            <div className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-xl border border-[#2C1A1D]/15 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md dark:border-white/15 dark:bg-[#24120E]/95 sm:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C8502D]/12 text-[#C8502D] dark:bg-[#E06A43]/15 dark:text-[#E06A43]">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p
                  className="text-[9px] uppercase tracking-[0.18em] text-[#2C1A1D]/50 dark:text-white/45"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Built For Conversion
                </p>
                <p
                  className="text-[12px] font-medium text-[#2C1A1D]/90 dark:text-white/90"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  Fast · SEO-Ready · Mobile-First
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 pb-6 md:px-10 md:pb-7">
          <div className="hero-a5 grid grid-cols-2 gap-6 border-t border-[#2C1A1D]/10 pt-5 dark:border-white/10 sm:grid-cols-4 md:gap-8">
            <div>
              <p
                className="text-[10px] uppercase tracking-[0.22em] text-[#2C1A1D]/45 dark:text-white/40"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Focus
              </p>
              <p
                className="mt-1 text-[13px] text-[#2C1A1D]/85 dark:text-white/85"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Business Sites & Stores
              </p>
            </div>

            <div>
              <p
                className="text-[10px] uppercase tracking-[0.22em] text-[#2C1A1D]/45 dark:text-white/40"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Stack
              </p>
              <p
                className="mt-1 text-[13px] text-[#2C1A1D]/85 dark:text-white/85"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Next.js · React · TypeScript
              </p>
            </div>

            <div>
              <p
                className="text-[10px] uppercase tracking-[0.22em] text-[#2C1A1D]/45 dark:text-white/40"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Performance
              </p>
              <p
                className="mt-1 text-[13px] text-[#2C1A1D]/85 dark:text-white/85"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Fast, mobile-first, SEO-ready
              </p>
            </div>

            <div>
              <p
                className="text-[10px] uppercase tracking-[0.22em] text-[#2C1A1D]/45 dark:text-white/40"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Delivery
              </p>
              <p
                className="mt-1 text-[13px] text-[#2C1A1D]/85 dark:text-white/85"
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
