export function About() {
  return (
    <section id="about" className="w-full scroll-mt-20 border-t border-[#2C1A1D]/10 bg-[#FBF9F5]">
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
          I build websites that work for your business.
        </h2>

        <div className="mx-auto h-[1px] w-12 bg-[#2C1A1D]/20" />

        <p
          className="mx-auto mt-8 max-w-[640px] text-[15px] leading-[1.8] text-[#2C1A1D]/70 md:text-[16px]"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          I&apos;m Boluwatife Daniel, a web developer who helps business owners get online properly — with websites that look professional, load fast, and actually bring in customers. Not just a pretty page, but a tool that helps you sell, book, and grow.
        </p>

        <p
          className="mx-auto mt-4 max-w-[640px] text-[15px] leading-[1.8] text-[#2C1A1D]/70 md:text-[16px]"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          Whether you need a simple business website or a full online store with payments and delivery, I handle the design, build, and launch from start to finish.
        </p>
      </div>
    </section>
  );
}
