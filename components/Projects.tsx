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
  },
  {
    title: "Zabak Mua",
    domain: "zabakmua.com",
    type: "Booking Platform",
    tagline: "Clear services, pricing & effortless online booking.",
    live: "https://zabakmua.com",
    video: "/ZABAKMUA.MP4",
  },
  {
    title: "Malu Luxury",
    domain: "maluxury.co.uk",
    type: "Luxury Brand Website",
    tagline: "High-end editorial design built for instant trust.",
    live: "https://maluxury.co.uk",
    video: "/MALUXURY.MP4",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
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
      { threshold: 0.5 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="group overflow-hidden rounded-3xl border border-line bg-surface shadow-sm transition-all duration-300 hover:border-accent/40">
      {/* VIDEO — MAIN FOCUS, EDGE TO EDGE, BIG ON MOBILE */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt sm:aspect-[16/9] md:aspect-[16/8.5]">
        <video
          ref={videoRef}
          src={project.video}
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />

        {/* Subtle browser bar */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 flex items-center justify-between border-b border-white/10 bg-black/35 px-4 py-2.5 backdrop-blur-md">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#E06A43]" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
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

      {/* SHARP, SMART INFO UNDER THE VIDEO */}
      <div className="flex flex-col gap-4 px-5 py-6 sm:px-7 md:flex-row md:items-center md:justify-between md:px-8 md:py-7">
        <div>
          <p
            className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-accent"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            {project.type}
          </p>
          <h3
            className="text-[24px] leading-[1.1] text-text md:text-[28px]"
            style={{ fontFamily: "var(--font-dm-serif), serif" }}
          >
            {project.title}
          </h3>
          <p
            className="mt-1.5 text-[13.5px] font-medium text-muted"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            {project.tagline}
          </p>
        </div>

        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-text px-6 py-3 text-[10.5px] font-bold uppercase tracking-[0.16em] text-bg transition-transform hover:scale-[1.03]"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Visit Live Site <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="work"
      className="w-full scroll-mt-20 border-t border-line bg-surface-alt/50 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:px-10 md:py-28">
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end">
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

        <div className="flex flex-col gap-8 md:gap-12">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
