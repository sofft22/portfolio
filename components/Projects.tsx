"use client";

import { useEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";

const PROJECTS = [
  {
    title: "Mocktopia Treats",
    domain: "mocktopiatreats.com",
    type: "E-Commerce · Bakery",
    description: "Custom box builder, card checkout & online orders running 24/7.",
    live: "https://mocktopiatreats.com",
    video: "/MOCKTOPIA.MP4",
    poster: "/MOCKTOPIA.png",
  },
  {
    title: "Zabak Mua",
    domain: "zabakmua.com",
    type: "Booking Platform",
    description: "Clear service pricing, add-ons & seamless online booking.",
    live: "https://zabakmua.com",
    video: "/ZABAKMUA.MP4",
    poster: "/ZABAKMUA.png",
  },
  {
    title: "M.A Luxury",
    domain: "maluxury.co.uk",
    type: "Luxury Brand Website",
    description: "Elevated editorial storefront built for instant brand trust.",
    live: "https://maluxury.co.uk",
    video: "/MALUXURY.MP4",
    poster: "/MALUXURY.png",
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
      { threshold: 0.4 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full border-b border-line pb-14 last:border-b-0 last:pb-0 md:pb-20">
      {/* VIDEO FRAME — CLEAN 16:9 RATIO, NOT OVERSTRETCHED */}
      <div className="relative w-full aspect-video overflow-hidden rounded-xl bg-surface-alt">
        {/* Backup PNG behind video */}
        <img
          src={project.poster}
          alt={`${project.title} preview`}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />

        {/* Video with PNG poster fallback */}
        <video
          ref={videoRef}
          src={project.video}
          poster={project.poster}
          muted
          loop
          playsInline
          preload="metadata"
          className="relative z-10 h-full w-full object-cover object-top"
        />

        {/* Minimal browser bar */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 flex items-center justify-between border-b border-white/10 bg-black/40 px-3 py-2 backdrop-blur-md sm:px-4 sm:py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#E06A43]" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <span
            className="rounded-md bg-white/10 px-2.5 py-0.5 text-[10px] tracking-wider text-white/85"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            {project.domain}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </div>
      </div>

      {/* CLEAN, SHARP INFO BELOW */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p
            className="mb-1 text-[10px] font-bold uppercase tracking-[0.22em] text-accent"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            {project.type}
          </p>
          <h3
            className="text-[24px] leading-[1.1] text-text md:text-[32px]"
            style={{ fontFamily: "var(--font-dm-serif), serif" }}
          >
            {project.title}
          </h3>
          <p
            className="mt-1.5 max-w-[500px] text-[13.5px] leading-[1.6] text-muted"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            {project.description}
          </p>
        </div>

        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-text px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-bg transition-transform hover:scale-[1.03]"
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
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:px-10 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-3 md:mb-16 md:flex-row md:items-end">
          <div>
            <p
              className="mb-2 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Selected Work
            </p>
            <h2
              className="text-[34px] leading-[1.05] text-text md:text-[52px]"
              style={{ fontFamily: "var(--font-dm-serif), serif" }}
            >
              Recent projects
            </h2>
          </div>
          <p
            className="max-w-[300px] text-[13.5px] leading-relaxed text-muted"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            Real businesses, live on the web.
          </p>
        </div>

        <div className="flex flex-col gap-14 md:gap-20">
          {PROJECTS.map((project) => (
            <ProjectShowcase key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
