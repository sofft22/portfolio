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
          Your business deserves more than just a website.
        </h2>

        <div className="mx-auto h-[1px] w-12 bg-accent/50" />

        <p
          className="mx-auto mt-8 max-w-[580px] text-[15px] leading-[1.85] text-muted md:text-[16.5px]"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          I&apos;m <span className="font-semibold text-text">Boluwatife Daniel</span>, the developer behind{" "}
          <span className="font-semibold text-text">SoftDev</span>. I create modern, thoughtfully designed websites that help businesses present themselves professionally, showcase what they offer, and make it easier for customers to take action.
        </p>

        <p
          className="mx-auto mt-4 max-w-[580px] text-[15px] leading-[1.85] text-muted md:text-[16.5px]"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          From beauty brands and service businesses to growing online stores, I focus on building websites around the way each business actually works — not forcing your business into another generic template.
        </p>

        <p
          className="mx-auto mt-4 max-w-[580px] text-[15px] leading-[1.85] text-muted md:text-[16.5px]"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          My process is simple: understand your business, bring the right design to life, and build a website that works smoothly across devices — with a simple dashboard so you can manage products, services, and images yourself, without paying monthly hosting fees.
        </p>

        <p
          className="mx-auto mt-8 max-w-[580px] text-[16px] italic leading-[1.7] text-text md:text-[18px]"
          style={{ fontFamily: "var(--font-dm-serif), serif" }}
        >
          Good design gets attention. A good website makes that attention count.
        </p>

        <div className="mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-7 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-text transition-colors hover:border-accent hover:bg-accent hover:text-[#FBF9F5]"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Let&apos;s Build Something →
          </a>
        </div>
      </div>
    </section>
  );
}
