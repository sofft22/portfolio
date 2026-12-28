"use client";

import { ExternalLink, Github } from "lucide-react";

const PROJECTS = [
  {
    title: "Mocktopia Treats",
    type: "E-Commerce Store",
    description:
      "A bakery & mocktail brand needed to sell online and manage orders. I built a full store with a custom box builder, weight-based delivery pricing, Stripe card checkout, promo codes, customer reviews, and an admin dashboard to manage products and orders.",
    outcome: "Customers can now order and pay online 24/7 without back-and-forth messages.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Stripe", "Drizzle", "Cloudflare D1"],
    live: "https://mocktopiatreats.com",
    github: "https://github.com/sofft22",
    image: "/projects/mocktopia.jpg",
  },
];

export function Projects() {
  return (
    <section id="work" className="mx-auto w-full max-w-[1200px] scroll-mt-20 px-6 py-16 md:py-24">
      <div className="mb-12 text-center">
        <p
          className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#2C1A1D]/50"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Recent Work
        </p>
        <h2
          className="text-[36px] leading-tight text-[#2C1A1D] md:text-[52px]"
          style={{ fontFamily: "var(--font-dm-serif), serif" }}
        >
          Built for real businesses
        </h2>
      </div>

      <div className="flex flex-col gap-8">
        {PROJECTS.map((project) => (
          <article
            key={project.title}
            className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#2C1A1D]/10 bg-white shadow-sm md:grid-cols-2"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EBE0D3] md:aspect-auto md:min-h-[320px]">
              {/* Replace with real screenshot at /projects/mocktopia.jpg */}
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover"
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
              />
            </div>

            <div className="flex flex-col p-7 md:p-9">
              <p
                className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2C1A1D]/50"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                {project.type}
              </p>
              <h3
                className="mb-3 text-[26px] text-[#2C1A1D]"
                style={{ fontFamily: "var(--font-dm-serif), serif" }}
              >
                {project.title}
              </h3>
              <p
                className="mb-4 text-[13.5px] leading-relaxed text-[#2C1A1D]/70"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                {project.description}
              </p>

              <p
                className="mb-5 rounded-lg bg-[#FBF9F5] border border-[#2C1A1D]/10 px-4 py-3 text-[13px] text-[#2C1A1D]"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                <strong>Result:</strong> {project.outcome}
              </p>

              <div className="mb-6 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-[#FBF9F5] px-2.5 py-1 text-[10px] font-medium text-[#2C1A1D]/70 border border-[#2C1A1D]/10"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center gap-4 border-t border-[#2C1A1D]/10 pt-4">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#2C1A1D] hover:underline"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Visit Live Site
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
