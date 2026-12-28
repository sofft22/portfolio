"use client";

import { Mail, MessageCircle, Github } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="w-full scroll-mt-20 border-t border-[#2C1A1D]/10 bg-[#FBF9F5]">
      <div className="mx-auto max-w-[800px] px-6 py-16 text-center md:py-24">
        <p
          className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#2C1A1D]/50"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Start a Project
        </p>

        <h2
          className="mb-6 text-[36px] leading-tight text-[#2C1A1D] md:text-[52px]"
          style={{ fontFamily: "var(--font-dm-serif), serif" }}
        >
          Ready to grow your business online?
        </h2>

        <p
          className="mx-auto mb-10 max-w-[500px] text-[15px] leading-[1.8] text-[#2C1A1D]/70"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          Tell me a bit about your business and what you need. I&apos;ll reply with ideas, a timeline, and a clear price — no pressure, no jargon.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="mailto:hello@yourdomain.com?subject=Website%20Project%20Inquiry"
            className="inline-flex items-center gap-2 rounded-full bg-[#2C1A1D] px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-transform hover:scale-105"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            <Mail className="h-4 w-4" /> Get a Quote
          </a>
          <a
            href="https://wa.me/234YOURNUMBER"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#2C1A1D]/30 px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2C1A1D] transition-colors hover:bg-[#2C1A1D]/5"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <p
          className="mt-8 text-[12px] text-[#2C1A1D]/50"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          Prefer email? Reach me at{" "}
          <a href="mailto:hello@yourdomain.com" className="underline hover:text-[#2C1A1D]">
            hello@yourdomain.com
          </a>
        </p>
      </div>
    </section>
  );
}
