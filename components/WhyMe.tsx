import { Wallet, SlidersHorizontal, Sparkles, ShieldCheck } from "lucide-react";

const REASONS = [
  {
    icon: Wallet,
    title: "No monthly hosting fees",
    desc: "Built on a modern stack that avoids recurring platform and plugin fees. You pay once to build it — not every month just to keep your website online.",
  },
  {
    icon: SlidersHorizontal,
    title: "You're in control",
    desc: "No developer needed for simple changes. Your website comes with a simple admin dashboard so you can upload products, update services, swap images, and edit content yourself anytime.",
  },
  {
    icon: Sparkles,
    title: "Built around your business",
    desc: "Not another generic template with your logo slapped on. Every section is designed around what you actually offer and how your customers buy or book from you.",
  },
  {
    icon: ShieldCheck,
    title: "Yours to own — 100%",
    desc: "Your website, your content, and your customer data stay under your control. No lock-ins, no hidden builder fees, and no dependence on anyone else to run your online presence.",
  },
];

export function WhyMe() {
  return (
    <section className="w-full border-t border-line bg-bg transition-colors duration-300">
      <div className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-28">
        <div className="mb-14 text-center">
          <p
            className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Why Work With Me
          </p>
          <h2
            className="text-[34px] leading-tight text-text md:text-[50px]"
            style={{ fontFamily: "var(--font-dm-serif), serif" }}
          >
            No monthly fees. No lock-in. Built for you.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason) => (
            <div
              key={reason.title}
              className="flex flex-col rounded-2xl border border-line bg-surface p-6"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-accent-soft">
                <reason.icon className="h-5 w-5 text-accent" />
              </div>
              <h3
                className="mb-2.5 text-[17px] font-semibold text-text"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                {reason.title}
              </h3>
              <p
                className="text-[13.5px] leading-[1.7] text-muted"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                {reason.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
