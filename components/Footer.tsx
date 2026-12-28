export function Footer() {
  return (
    <footer className="w-full border-t border-line bg-deep text-[#FBF9F5] transition-colors duration-300">
      <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-4 px-6 py-8 text-center md:flex-row md:px-10 md:text-left">
        <span
          className="text-[14px] font-bold uppercase tracking-[0.18em]"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          SoftDev<span className="text-accent">.</span>
        </span>

        <p
          className="text-[12px] text-[#FBF9F5]/60"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          © {new Date().getFullYear()} Boluwatife Daniel · All rights reserved.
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
