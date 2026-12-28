export function About() {
  return (
    <section id="about" className="w-full border-t border-[#2C1A1D]/10 bg-[#FBF9F5]">
      <div className="mx-auto max-w-[800px] px-6 py-16 text-center md:py-24">
        <p
          className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#2C1A1D]/50"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          About Me
        </p>

        <h2
          className="mb-8 text-[36px] leading-tight text-[#2C1A1D] md:text-[52px]"
          style={{ fontFamily: "var(--font-dm-serif), serif" }}
        >
          Building with care & purpose.
        </h2>

        <div className="mx-auto h-[1px] w-12 bg-[#2C1A1D]/20" />

        <p
          className="mx-auto mt-8 max-w-[640px] text-[15px] leading-[1.8] text-[#2C1A1D]/70 md:text-[16px]"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          I&apos;m a web developer passionate about clean interfaces, strong performance, and products that feel effortless to use. From full-stack e-commerce builds to focused landing pages, I care about the details that make software reliable.
        </p>

        <p
          className="mx-auto mt-4 max-w-[640px] text-[15px] leading-[1.8] text-[#2C1A1D]/70 md:text-[16px]"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          My core stack is Next.js, React, TypeScript, Tailwind CSS, and Cloudflare — with experience in Stripe payments, Drizzle ORM, and D1 databases.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Stripe", "Drizzle", "Cloudflare"].map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#2C1A1D]/15 bg-white px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-[#2C1A1D]/80"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
