import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="w-full border-t border-line bg-surface text-text transition-colors duration-300 dark:bg-[#1A0C09] dark:text-[#FBF9F5]">
      <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-4 px-6 py-8 text-center md:flex-row md:px-10 md:text-left">
        <Link href="/" className="flex items-center gap-3">
          <Logo className="h-8 w-8 shrink-0 rounded-[9px]" />
          <span
            className="text-[15px] font-bold uppercase tracking-[0.18em] text-text dark:text-[#FBF9F5]"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            SoftDev<span className="text-accent">.</span>
          </span>
        </Link>

        <p
          className="text-[12px] text-muted dark:text-[#FBF9F5]/60"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          © {new Date().getFullYear()} SoftDev · All rights reserved.
        </p>

        <a
          href="#hero"
          className="text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent dark:text-[#FBF9F5]/70 dark:hover:text-[#FBF9F5]"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
