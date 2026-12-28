export function About() {
  return (
    <section
      id="about"
      className="w-full scroll-mt-20 border-t border-line bg-surface-alt/60 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[760px] px-6 py-20 text-center md:py-28">
        <p
          className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          About
        </p>

        <h2
          className="mb-8 text-[34px] leading-[1.1] text-text md:text-[48px]"
          style={{ fontFamily: "var(--font-dm-serif), serif" }}
        >
          Simple websites that do the hard work for you.
        </h2>

        <div className="mx-auto h-[1px] w-12 bg-accent/50" />

        <p
          className="mx-auto mt-8 max-w-[580px] text-[15px] leading-[1.85] text-muted md:text-[16.5px]"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          I&apos;m Boluwatife Daniel — the developer behind SoftDev. I build clean, fast websites for businesses that want to look serious online and stop losing customers to slow or outdated pages.
        </p>

        <p
          className="mx-auto mt-4 max-w-[580px] text-[15px] leading-[1.85] text-muted md:text-[16.5px]"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          No bloated templates, no monthly fees, and no confusing tech talk. You tell me what your business needs, and I design, build, and launch the whole thing for you — ready to bring in orders and bookings.
        </p>

        <div className="mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-[10.5px] font-bold uppercase tracking-[0.16em] text-text transition-colors hover:border-accent hover:bg-accent hover:text-[#FBF9F5]"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Let&apos;s Talk About Your Project →
          </a>
        </div>
      </div>
    </section>
  );
}
