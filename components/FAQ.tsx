"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "Will I have to pay monthly fees?",
    a: "No. Your website is built so you don't get stuck with recurring hosting or platform subscriptions. You pay a one-time build cost to get it live and own it 100%.",
  },
  {
    q: "Can I update the website myself?",
    a: "Yes. For online stores and booking sites, you get a simple admin dashboard where you can upload products, change prices, update services, and swap images without needing a developer.",
  },
  {
    q: "How long does it take to build?",
    a: "Most landing pages take about 1–2 weeks. Full online stores or booking platforms usually take 2–4 weeks depending on the features you need.",
  },
  {
    q: "Do you handle the domain and going live?",
    a: "Yes. I handle the design, build, and launch from start to finish — including connecting your domain, setting up payments, and making sure everything works smoothly on every phone.",
  },
  {
    q: "How do payments and orders work?",
    a: "For online stores, I integrate secure card payments like Stripe or Paystack, and set up an order dashboard so you can see every customer order clearly.",
  },
  {
    q: "What do I need to get started?",
    a: "Just tell me what your business does, what you want customers to do (call, book, or buy), and any photos or content you already have. We take it from there.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="w-full scroll-mt-20 border-t border-line bg-bg transition-colors duration-300"
    >
      <div className="mx-auto max-w-[820px] px-6 py-20 md:py-28">
        <div className="mb-12 text-center">
          <p
            className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Common Questions
          </p>
          <h2
            className="text-[34px] leading-tight text-text md:text-[48px]"
            style={{ fontFamily: "var(--font-dm-serif), serif" }}
          >
            Everything you need to know.
          </h2>
        </div>

        <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-surface-alt/50 md:px-8 md:py-6"
                >
                  <span
                    className="text-[15px] font-semibold text-text md:text-[16.5px]"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {item.q}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-accent bg-accent text-[#FBF9F5]"
                        : "border-line text-muted"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-[220px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p
                    className="px-6 pb-6 text-[14px] leading-[1.75] text-muted md:px-8 md:pb-7 md:text-[15px]"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
