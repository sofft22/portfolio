export function Footer() {
  return (
    <footer id="footer" className="w-full border-t border-[#2C1A1D]/10 bg-[#2C1A1D] text-[#FBF9F5]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-6 py-10 text-center md:flex-row md:text-left">
        <span
          className="uppercase tracking-[0.15em] text-[14px]"
          style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 600 }}
        >
          YourName
        </span>

        <p
          className="text-[12px] text-[#FBF9F5]/60"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          © {new Date().getFullYear()} Your Name. Built with Next.js & Tailwind.
        </p>

        <a
          href="#hero"
          className="text-[11px] uppercase tracking-[0.15em] text-[#FBF9F5]/70 hover:text-[#FBF9F5]"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
