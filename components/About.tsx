export function About() {
  return (
    <section
      id="about"
      className="w-full scroll-mt-20 border-t border-line bg-surface-alt/60 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[820px] px-6 py-20 text-center md:py-28">
        <p
          className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          About SoftDev
        </p>

        <h2
          className="mb-8 text-[34px] leading-[1.08] text-text md:text-[50px]"
          style={{ fontFamily: "var(--font-dm-serif), serif" }}
        >
          Built to make your business impossible to ignore.
        </h2>

        <div className="mx-auto h-[1px] w-12 bg-accent/60" />

        <p
          className="mx-auto mt-8 max-w-[620px] text-[15px] leading-[1.8] text-muted md:text-[16px]"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          I&apos;m <span className="font-semibold text-text">Boluwatife Daniel</span>, the developer behind{" "}
          <span className="font-semibold text-text">SoftDev</span>. I help business owners get online properly — with fast, professional websites that look trusted and actually bring in customers.
        </p>

        <p
          className="mx-auto mt-4 max-w-[620px] text-[15px] leading-[1.8] text-muted md:text-[16px]"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          No bloated templates, no hidden monthly fees, no complicated jargon. Whether you need a clean landing page, a booking site, or a full online store, I handle the design, build, and launch from start to finish.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {[
            "Fast & Mobile-Ready",
            "You Own It 100%",
            "No Monthly Fees",
            "Built to Sell",
          ].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line bg-surface px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-text/80"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
