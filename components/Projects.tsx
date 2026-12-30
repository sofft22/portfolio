"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";

const PROJECTS = [
  {
    title: "Mocktopia Treats",
    domain: "mocktopiatreats.com",
    live: "https://mocktopiatreats.com",
    video: "/MOCKTOPIA.MP4",
    poster: "/MOCKTOPIA.png",
    posterMobile: "/MOCKTOPIA-MOBILE.PNG",
  },
  {
    title: "Zabak Mua",
    domain: "zabakmua.com",
    live: "https://zabakmua.com",
    video: "/ZABAKMUA.MP4",
    poster: "/ZABAKMUA.png",
    posterMobile: "/ZABAKMUA-MOBILE.PNG",
  },
  {
    title: "M.A Luxury",
    domain: "maluxury.co.uk",
    live: "https://maluxury.co.uk",
    video: "/MALUXURY.MP4",
    poster: "/MALUXURY.png",
    posterMobile: "/MALUXURY-MOBILE.PNG",
  },
];

function ProjectSlide({
  project,
}: {
  project: (typeof PROJECTS)[number];
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const articleRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    const card = articleRef.current;
    if (!video || !card) return;

    // Force load & try immediate play
    video.muted = true;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise.catch(() => {
                // Retry once metadata is ready if browser blocked early play
                video.addEventListener(
                  "canplay",
                  () => {
                    video.play().catch(() => {});
                  },
                  { once: true }
                );
              });
            }
          } else {
            video.pause();
          }
        });
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.15, // triggers as soon as 15% of the slide is visible
      }
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={articleRef}
      className="w-[88vw] max-w-[760px] shrink-0 snap-center sm:w-[78vw] lg:w-[680px]"
    >
      {/* VIDEO FRAME */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-surface-alt sm:aspect-[16/11] lg:aspect-[16/10]">
        
        {/* Mobile poster */}
        <img
          src={project.posterMobile || project.poster}
          alt={`${project.title} preview`}
          className="absolute inset-0 h-full w-full object-cover object-top md:hidden"
        />

        {/* Desktop poster */}
        <img
          src={project.poster}
          alt={`${project.title} preview`}
          className="absolute inset-0 hidden h-full w-full object-cover object-top md:block"
        />

        {/* Shared video */}
        <video
          ref={videoRef}
          src={project.video}
          poster={project.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="relative z-10 h-full w-full object-cover object-top"
        />

        {/* Browser chrome */}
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

      {/* ONLY VISIT LIVE SITE LINK */}
      <div className="mt-4 text-center">
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-accent transition-opacity hover:opacity-75"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Visit Live Site <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}

export function Projects() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scroll = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.85;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section
      id="work"
      className="w-full scroll-mt-20 border-t border-line bg-surface-alt/50 py-14 transition-colors duration-300 md:py-20"
    >
      {/* HORIZONTAL TRACK */}
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-6 pb-4 md:gap-8 md:px-10"
      >
        {PROJECTS.map((project) => (
          <ProjectSlide key={project.title} project={project} />
        ))}

        {/* FINAL CTA SLIDE */}
        <div className="flex w-[80vw] max-w-[380px] shrink-0 snap-center items-center justify-center px-4 text-center sm:w-[50vw]">
          <div className="rounded-2xl border border-line bg-surface px-8 py-10">
            <h3
              className="text-[26px] leading-tight text-text"
              style={{ fontFamily: "var(--font-dm-serif), serif" }}
            >
              Want something like these?
            </h3>
            <p
              className="mt-3 text-[13.5px] leading-relaxed text-muted"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              Let&apos;s build a website that works as hard as you do.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FBF9F5] transition-all hover:bg-accent-bright hover:scale-[1.03]"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Start a Project <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* SLIDER CONTROLS */}
      <div className="mt-5 flex items-center justify-center gap-3 md:mt-6">
        <button
          onClick={() => scroll("left")}
          aria-label="Previous project"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-text transition-colors hover:border-accent hover:text-accent"
        >
          ←
        </button>
        <span
          className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Swipe / Drag to explore
        </span>
        <button
          onClick={() => scroll("right")}
          aria-label="Next project"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-text transition-colors hover:border-accent hover:text-accent"
        >
          →
        </button>
      </div>
    </section>
  );
}
