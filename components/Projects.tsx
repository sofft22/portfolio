"use client";

import { useEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";

const PROJECTS = [
  {
    title: "Mocktopia Treats",
    domain: "mocktopiatreats.com",
    type: "E-Commerce · Bakery & Mocktails",
    description:
      "A bakery & mocktail brand needed to sell online and manage orders without back-and-forth messages. Built a full store with a custom box builder, weight-based delivery pricing, secure card checkout, promo codes, customer reviews, and an admin dashboard.",
    outcome: "Customers can order, customize boxes, and pay online 24/7.",
    live: "https://mocktopiatreats.com",
    video: "/projects/MOCKTOPIA.MP4",
  },
  {
    title: "Zabak Mua",
    domain: "zabakmua.com",
    type: "Booking & Service Platform",
    description:
      "A beauty & styling brand needed a professional online presence where clients could browse services, see transparent pricing with add-ons and deposits, and book sessions easily.",
    outcome: "Clear service pricing and a smoother booking flow for clients.",
    live: "https://zabakmua.com",
    video: "/projects/ZABAKMUA.MP4",
  },
  {
    title: "Malu Luxury",
    domain: "maluxury.co.uk",
    type: "Luxury Brand Website",
    description:
      "A premium UK luxury brand required an elevated, editorial website that matched the quality of their products — fast, refined, and mobile-first.",
    outcome: "A high-end digital storefront that builds instant brand trust.",
    live: "https://maluxury.co.uk",
    video: "/projects/MALUXURY.MP4",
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
      { threshold: 0.55 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-surface shadow-sm transition-all duration-300 hover:border-accent/40 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] md:grid-cols-12">
      {/* VIDEO SIDE */}
      <div
        className={`relative min-h-[240px] w-full overflow-hidden bg-surface-alt md:col-span-7 md:min-h-[420px] ${
          index % 2 === 1 ? "md:order-2" : ""
        }`}
      >
        <video
          ref={videoRef}
          src={project.video}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />

        {/* Browser bar overlay */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 flex items-center justify-between border-b border-white/10 bg-black/35 px-4 py-3 backdrop-blur-md">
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

      {/* CONTENT SIDE */}
      <div className="flex flex-col justify-between p-7 md:col-span-5 md:p-10">
        <div>
          <p
            className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-accent"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            {project.type}
          </p>

          <h3
            className="mb-4 text-[28px] leading-[1.08] text-text md:text-[36px]"
            style={{ fontFamily: "var(--font-dm-serif), serif" }}
          >
            {project.title}
          </h3>

          <p
            className="mb-6 text-[14px] leading-[1.75] text-muted"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            {project.description}
          </p>

          <div className="rounded-2xl border border-line bg-bg px-5 py-4">
            <p
              className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Outcome
            </p>
            <p
              className="mt-1 text-[13.5px] font-medium leading-[1.55] text-text"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              {project.outcome}
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-text px-6 py-3 text-[10.5px] font-bold uppercase tracking-[0.16em] text-bg transition-transform hover:scale-[1.03]"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Visit Live Site <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <span
            className="hidden text-[11px] uppercase tracking-[0.15em] text-muted sm:block"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            {project.domain}
          </span>
        </div>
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
      <div className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-28">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p
              className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Selected Work
            </p>
            <h2
              className="text-[36px] leading-[1.05] text-text md:text-[54px]"
              style={{ fontFamily: "var(--font-dm-serif), serif" }}
            >
              Recent projects
            </h2>
          </div>
          <p
            className="max-w-[340px] text-[14px] leading-relaxed text-muted"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            Real businesses, live on the web. Watch them in action and visit the live sites.
          </p>
        </div>

        <div className="flex flex-col gap-10">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
