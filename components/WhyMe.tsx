import { Check, LayoutDashboard, ShieldCheck, Sparkles } from "lucide-react";

const POINTS = [
  {
    title: "No monthly hosting fees",
    desc: "Built on a modern stack with no recurring platform or plugin subscriptions — you pay once, not every month just to stay online.",
  },
  {
    title: "You're in control",
    desc: "Upload products, update services, swap images, and edit content yourself from a simple dashboard — no developer needed for small changes.",
    highlight: true,
  },
  {
    title: "Built around your business",
    desc: "Not another generic template with your logo attached. Designed around what you offer and how customers buy or book from you.",
  },
  {
    title: "Yours to own — 100%",
    desc: "Your website, content, and customer data stay under your control. No lock-ins or dependence on a third-party builder.",
  },
];

export function WhyMe() {
  return (
    <section className="w-full border-t border-line bg-bg transition-colors duration-300">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-16">
        
        {/* LEFT — EDITORIAL HEADING */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <p
            className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Why Work With Me
          </p>

          <h2
            className="text-[36px] leading-[1.06] text-text md:text-[50px]"
            style={{ fontFamily: "var(--font-dm-serif), serif" }}
          >
            Built to work for you, not lock you in.
          </h2>

          <p
            className="mt-5 max-w-[420px] text-[15px] leading-[1.75] text-muted"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            Most businesses get stuck paying monthly fees or relying on a developer for tiny changes. I build websites that give you full control from day one.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-line bg-surface px-5 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
              <LayoutDashboard className="h-5 w-5" />
            </div>
            <div>
              <p
                className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Included with every build
              </p>
              <p
                className="mt-0.5 text-[13.5px] font-medium text-text"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Simple dashboard to manage your content yourself
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT — CLEAN HAIRLINE LIST (NO 4 BOXES) */}
        <div className="flex flex-col justify-center divide-y divide-line lg:col-span-7">
          {POINTS.map((point) => (
            <div
              key={point.title}
              className="flex gap-4 py-6 first:pt-0 last:pb-0"
            >
              <div
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                  point.highlight
                    ? "bg-accent text-[#FBF9F5]"
                    : "border border-line bg-surface text-accent"
                }`}
              >
                <Check className="h-3.5 w-3.5" />
              </div>

              <div>
                <h3
                  className="text-[18px] font-semibold text-text"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {point.title}
                </h3>
                <p
                  className="mt-1.5 max-w-[560px] text-[14px] leading-[1.7] text-muted"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  {point.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
