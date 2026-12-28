"use client";

import { useEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";

const PROJECTS = [
  {
    title: "Mocktopia Treats",
    domain: "mocktopiatreats.com",
    type: "E-Commerce · Bakery",
    tagline: "Custom boxes, card checkout & orders running 24/7.",
    live: "https://mocktopiatreats.com",
    video: "/MOCKTOPIA.MP4",
    poster: "/MOCKTOPIA.PNG",
  },
  {
    title: "Zabak Mua",
    domain: "zabakmua.com",
    type: "Booking Platform",
    tagline: "Clear services, pricing & effortless online booking.",
    live: "https://zabakmua.com",
    video: "/ZABAKMUA.MP4",
    poster: "/ZABAKMUA.PNG",
  },
  {
    title: "M.A Luxury",
    domain: "maluxury.co.uk",
    type: "Luxury Brand Website",
    tagline: "High-end editorial design built for instant trust.",
    live: "https://maluxury.co.uk",
    video: "/MALUXURY.MP4",
    poster: "/M.A LUXURY.PNG",
  },
];

function ProjectShowcase({
  project,
}: {
  project: (typeof PROJECTS)[number];
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.45 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full border-b border-line pb-16 last:border-b-0 last:pb-0 md:pb-24">
      {/* HUGE EDGE-TO-EDGE VIDEO AREA ON MOBILE — NO CARD BOX */}
      <div className="relative w-full overflow-hidden bg-surface-alt min-h-[440px] sm:min-h-[540px] md:min-h-[660px]">
        
        {/* Backup PNG behind video */}
        <img
          src={project.poster}
          alt={`${project.title} preview`}
          className="absolute inset-0 h-full w-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.opacity = "0";
          }}
        />

        {/* Video with poster fallback */}
        <video
          ref={videoRef}
          src={project.video}
          poster={project.poster}
          muted
          loop
          playsInline
          preload="metadata"
          className="relative z-10 h-full w-full object-cover"
        />

        {/* Minimal browser bar */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 flex items-center justify-between border-b border-white/10 bg-black/35 px-4 py-3 backdrop-blur-md">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E06A43]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          </div>
          <span
            className="rounded-md bg-white/10 px-3 py-1 text-[10px] tracking-wider text-white/80"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            {project.domain}
          </span>
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </div>
      </div>

      {/* SHARP INFO UNDER THE VIDEO */}
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p
            className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-accent"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            {project.type}
          </p>
          <h3
            className="text-[28px] leading-[1.08] text-text md:text-[38px]"
            style={{ fontFamily: "var(--font-dm-serif), serif" }}
          >
            {project.title}
          </h3>
          <p
            className="mt-2 max-w-[520px] text-[14.5px] leading-[1.6] text-muted"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            {project.tagline}
          </p>
        </div>

        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-text px-6 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-bg transition-transform hover:scale-[1.03]"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Visit Live Site <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section
      id="work"
      className="w-full scroll-mt-20 border-t border-line bg-surface-alt/50 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1280px] px-3 py-16 sm:px-6 md:px-10 md:py-28">
        <div className="mb-12 flex flex-col justify-between gap-4 px-2 md:mb-20 md:flex-row md:items-end md:px-0">
          <div>
            <p
              className="mb-2 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Selected Work
            </p>
            <h2
              className="text-[34px] leading-[1.05] text-text md:text-[54px]"
              style={{ fontFamily: "var(--font-dm-serif), serif" }}
            >
              Recent projects
            </h2>
          </div>
          <p
            className="max-w-[320px] text-[13.5px] leading-relaxed text-muted"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            Real businesses, live on the web. Watch them in action.
          </p>
        </div>

        <div className="flex flex-col gap-16 md:gap-28">
          {PROJECTS.map((project) => (
            <ProjectShowcase key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
