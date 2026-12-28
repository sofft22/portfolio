export function Footer() {
  return (
    <footer className="w-full border-t border-line bg-deep text-[#FBF9F5]">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-6 py-10 text-center md:flex-row md:px-10 md:text-left">
        <span
          className="text-[14px] font-bold uppercase tracking-[0.18em]"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Boluwatife<span className="text-accent">.</span>
        </span>

        <p
          className="text-[12px] text-[#FBF9F5]/60"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          © {new Date().getFullYear()} Boluwatife Daniel. Built with Next.js & Tailwind.
        </p>

        <a
          href="#hero"
          className="text-[11px] uppercase tracking-[0.16em] text-[#FBF9F5]/70 transition-colors hover:text-[#FBF9F5]"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
