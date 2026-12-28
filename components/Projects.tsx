"use client";

import { ExternalLink, Github } from "lucide-react";

const PROJECTS = [
  {
    title: "Mocktopia Treats",
    description:
      "Full-stack e-commerce site for a bakery & mocktail brand. Custom box builder, weight-based shipping, Stripe checkout, promo codes, reviews, and an admin dashboard.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Stripe", "Drizzle", "Cloudflare D1"],
    live: "https://mocktopiatreats.com",
    github: "https://github.com/sofft22",
    image: "/projects/mocktopia.jpg",
  },
  {
    title: "Project Two",
    description: "Short description of what it does, the problem it solves, and what you learned building it.",
    stack: ["React", "Node.js", "PostgreSQL"],
    live: "#",
    github: "#",
    image: "/projects/project-two.jpg",
  },
  {
    title: "Project Three",
    description: "Short description of what it does, the problem it solves, and what you learned building it.",
    stack: ["Next.js", "Tailwind", "API Integration"],
    live: "#",
    github: "#",
    image: "/projects/project-three.jpg",
  },
];

export function Projects() {
  return (
    <section id="projects" className="mx-auto w-full max-w-[1200px] px-6 py-16 md:py-24">
      <div className="mb-12 text-center">
        <p
          className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#2C1A1D]/50"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Selected Work
        </p>
        <h2
          className="text-[36px] leading-tight text-[#2C1A1D] md:text-[52px]"
          style={{ fontFamily: "var(--font-dm-serif), serif" }}
        >
          Projects
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {PROJECTS.map((project) => (
          <article
            key={project.title}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#2C1A1D]/10 bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EBE0D3]">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3
                className="mb-2 text-[20px] text-[#2C1A1D]"
                style={{ fontFamily: "var(--font-dm-serif), serif" }}
              >
                {project.title}
              </h3>
              <p
                className="mb-4 flex-1 text-[13px] leading-relaxed text-[#2C1A1D]/70"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                {project.description}
              </p>

              <div className="mb-5 flex flex-wrap gap-1.5">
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

              <div className="flex items-center gap-4 border-t border-[#2C1A1D]/10 pt-4">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#2C1A1D] hover:underline"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Live
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#2C1A1D]/60 hover:text-[#2C1A1D]"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  <Github className="h-3.5 w-3.5" /> Code
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
