"use client";

import { Mail, MessageCircle, Github } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="w-full scroll-mt-20 border-t border-line bg-bg">
      <div className="mx-auto max-w-[860px] px-6 py-20 text-center md:py-28">
        <p
          className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Start a Project
        </p>

        <h2
          className="mb-6 text-[36px] leading-tight text-text md:text-[54px]"
          style={{ fontFamily: "var(--font-dm-serif), serif" }}
        >
          Ready to grow your business online?
        </h2>

        <p
          className="mx-auto mb-10 max-w-[500px] text-[15px] leading-[1.8] text-muted"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          Tell me a bit about your business and what you need. I&apos;ll reply with ideas, a timeline, and a clear quote — no pressure, no jargon.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="mailto:boluwatifedaniel2009@gmail.com?subject=Website%20Project%20Inquiry"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-9 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FBF9F5] transition-all hover:bg-accent-bright hover:scale-[1.02]"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            <Mail className="h-4 w-4" /> Get a Quote
          </a>
          <a
            href="https://wa.me/2348000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-9 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-text transition-colors hover:border-accent/50"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            <MessageCircle className="h-4 w-4 text-accent" /> Chat on WhatsApp
          </a>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <a
            href="https://github.com/sofft22"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted transition-colors hover:text-accent"
          >
            <Github className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
