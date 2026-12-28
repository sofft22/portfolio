import { Check } from "lucide-react";

const POINTS = [
  {
    title: "No recurring hosting fees",
    desc: "No expensive platforms or unnecessary monthly hosting subscriptions. Just a cost-effective setup.",
  },
  {
    title: "Manage it yourself",
    desc: "Add products, update prices, upload images and edit content anytime through your own admin dashboard.",
    highlight: true,
  },
  {
    title: "Designed for your business",
    desc: "Built around your brand, services and how your customers shop, book or connect with you.",
  },
  {
    title: "Full control, no lock-in",
    desc: "You own your website and content. No platform restrictions or developer dependency for everyday updates.",
  },
];

export function WhyMe() {
  return (
    <section className="w-full border-t border-line bg-bg transition-colors duration-300">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:items-center lg:gap-16">
        
        {/* LEFT — EYEBROW + HEADING */}
        <div className="lg:col-span-5">
          <p
            className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Why Work With Me
          </p>

          <h2
            className="text-[34px] leading-[1.08] text-text md:text-[48px]"
            style={{ fontFamily: "var(--font-dm-serif), serif" }}
          >
            A website that&apos;s yours to own and yours to run.
          </h2>
        </div>

        {/* RIGHT — 4 CLEAN POINTS */}
        <div className="flex flex-col divide-y divide-line lg:col-span-7">
          {POINTS.map((point) => (
            <div
              key={point.title}
              className="flex gap-4 py-5 first:pt-0 last:pb-0"
            >
              <div
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                  point.highlight
                    ? "bg-accent text-[#FBF9F5]"
                    : "border border-line bg-surface text-accent"
                }`}
              >
                <Check className="h-3 w-3" />
              </div>

              <div>
                <h3
                  className={`text-[16.5px] font-semibold ${
                    point.highlight ? "text-accent" : "text-text"
                  }`}
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {point.title}
                </h3>
                <p
                  className="mt-1 max-w-[520px] text-[13.5px] leading-[1.65] text-muted"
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
