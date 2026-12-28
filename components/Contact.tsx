"use client";

import { Mail, Github, Linkedin } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="w-full border-t border-[#2C1A1D]/10 bg-[#FBF9F5]">
      <div className="mx-auto max-w-[800px] px-6 py-16 text-center md:py-24">
        <p
          className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#2C1A1D]/50"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Get in Touch
        </p>

        <h2
          className="mb-6 text-[36px] leading-tight text-[#2C1A1D] md:text-[52px]"
          style={{ fontFamily: "var(--font-dm-serif), serif" }}
        >
          Let&apos;s work together.
        </h2>

        <p
          className="mx-auto mb-10 max-w-[480px] text-[15px] leading-[1.8] text-[#2C1A1D]/70"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          Have a project in mind, or just want to say hello? My inbox is always open.
        </p>

        <a
          href="mailto:you@example.com"
          className="inline-flex items-center gap-2 rounded-full bg-[#2C1A1D] px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-transform hover:scale-105"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          <Mail className="h-4 w-4" /> Email Me
        </a>

        <div className="mt-12 flex items-center justify-center gap-6">
          <a href="https://github.com/sofft22" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-[#2C1A1D]/60 transition-colors hover:text-[#2C1A1D]">
            <Github className="h-5 w-5" />
          </a>
          <a href="https://linkedin.com/in/yourhandle" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-[#2C1A1D]/60 transition-colors hover:text-[#2C1A1D]">
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
