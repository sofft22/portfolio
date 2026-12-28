"use client";

import { ExternalLink } from "lucide-react";

const PROJECTS = [
  {
    title: "Mocktopia Treats",
    domain: "mocktopiatreats.com",
    type: "E-Commerce · Bakery & Mocktails",
    description:
      "A bakery & mocktail brand needed to sell online and manage orders without back-and-forth messages. Built a full store with a custom box builder, weight-based delivery pricing, Stripe card checkout, promo codes, customer reviews, and an admin dashboard.",
    outcome: "Customers can order, customize boxes, and pay online 24/7.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Stripe", "Drizzle", "Cloudflare D1"],
    live: "https://mocktopiatreats.com",
    image: "/projects/mocktopia.jpg",
  },
  {
    title: "Zabak Mua",
    domain: "zabakmua.com",
    type: "Booking & Service Platform",
    description:
      "A beauty & styling brand needed a professional online presence where clients could browse services, see transparent pricing with add-ons and deposits, and book sessions easily.",
    outcome: "Clear service pricing and a smoother booking flow for clients.",
    stack: ["Next.js", "React", "Tailwind", "TypeScript"],
    live: "https://zabakmua.com",
    image: "/projects/zabakmua.jpg",
  },
  {
    title: "Malu Luxury",
    domain: "maluxury.co.uk",
    type: "Luxury Brand Website",
    description:
      "A premium UK luxury brand required an elevated, editorial website that matched the quality of their products — fast, refined, and mobile-first.",
    outcome: "A high-end digital storefront that builds instant brand trust.",
    stack: ["Next.js", "Tailwind", "TypeScript", "SEO"],
    live: "https://maluxury.co.uk",
    image: "/projects/maluxury.jpg",
  },
];

export function Projects() {
  return (
    <section id="work" className="w-full border-t border-line bg-surface-alt/60">
      <div className="mx-auto w-full max-w-[1280px] scroll-mt-20 px-6 py-20 md:px-10 md:py-28">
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
            Real businesses, live on the web. Click through to see them in action.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {PROJECTS.map((project, index) => (
            <article
              key={project.title}
              className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition-colors hover:border-accent/40 md:grid-cols-12"
            >
              {/* Image / Preview side */}
              <div
                className={`relative min-h-[240px] w-full overflow-hidden bg-surface-alt md:col-span-5 md:min-h-[340px] ${
                  index % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  onError={(e) => {
                    const el = e.currentTarget as HTMLImageElement;
                    el.style.display = "none";
                  }}
                />
                {/* Fallback texture + domain label if image missing */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span
                    className="rounded-full border border-line bg-bg/80 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-text backdrop-blur-sm"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {project.domain}
                  </span>
                </div>
              </div>

              {/* Content side */}
              <div className="flex flex-col justify-between p-7 md:col-span-7 md:p-10">
                <div>
                  <p
                    className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-accent"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {project.type}
                  </p>
                  <h3
                    className="mb-3 text-[28px] text-text md:text-[34px]"
                    style={{ fontFamily: "var(--font-dm-serif), serif" }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="mb-5 text-[14px] leading-relaxed text-muted"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    {project.description}
                  </p>

                  <p
                    className="mb-6 rounded-xl border border-line bg-bg px-4 py-3 text-[13px] text-text"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    <span className="font-semibold text-accent">Outcome: </span>
                    {project.outcome}
                  </p>

                  <div className="mb-7 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line bg-surface-alt px-3 py-1 text-[10.5px] font-medium text-muted"
                        style={{ fontFamily: "var(--font-inter), sans-serif" }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-line pt-5">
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
          ))}
        </div>
      </div>
    </section>
  );
}
