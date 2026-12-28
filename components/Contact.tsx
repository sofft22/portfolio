"use client";

import { Mail, MessageCircle, Github } from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      className="w-full scroll-mt-20 border-t border-line bg-surface-alt/60 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[860px] px-6 py-20 text-center md:py-28">
        <p
          className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Start a Project
        </p>

        <h2
          className="mx-auto mb-6 max-w-[680px] text-[36px] leading-[1.08] text-text md:text-[54px]"
          style={{ fontFamily: "var(--font-dm-serif), serif" }}
        >
          Let&apos;s turn your website into your hardest worker.
        </h2>

        <p
          className="mx-auto mb-10 max-w-[500px] text-[15px] leading-[1.8] text-muted md:text-[16.5px]"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          Tell me what your business needs. I&apos;ll reply with a clear plan, timeline, and honest price — no jargon, no pressure.
        </p>

        <div className="flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <a
            href="https://wa.me/2347072789513?text=Hi%20SoftDev%2C%20I%27d%20like%20to%20talk%20about%20a%20website%20for%20my%20business."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FBF9F5] transition-all hover:bg-accent-bright hover:scale-[1.02] sm:w-auto"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>

          <a
            href="mailto:boluwatifedaniel2009@gmail.com?subject=Website%20Project%20Inquiry"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line bg-surface px-8 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-text transition-colors hover:border-accent hover:text-accent sm:w-auto"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            <Mail className="h-4 w-4" /> Send an Email
          </a>
        </div>

        <p
          className="mt-6 text-[12.5px] text-muted"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          Or call / WhatsApp directly:{" "}
          <a
            href="https://wa.me/2347072789513"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-text underline decoration-accent/60 underline-offset-4 hover:text-accent"
          >
            0707 278 9513
          </a>
        </p>

        <div className="mt-10 flex items-center justify-center gap-5">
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
