import { Check } from "lucide-react";

const POINTS = [
  {
    title: "No recurring hosting fees",
    desc: "No monthly subscriptions or expensive platform fees. Just a cost-effective setup.",
  },
  {
    title: "Manage it yourself",
    desc: "Add products, update prices, upload images and edit content from your dashboard.",
    highlight: true,
  },
  {
    title: "Designed for your business",
    desc: "Built around your brand and how your customers shop, book or connect.",
  },
  {
    title: "Full control, no lock-in",
    desc: "You own your website and content — no platform restrictions or lock-in.",
  },
];

export function WhyMe() {
  return (
    <section className="w-full border-t border-line bg-bg transition-colors duration-300">
      <div className="mx-auto max-w-[860px] px-6 py-24 text-center md:py-32">
        
        {/* CENTERED HEADING */}
        <p
          className="mb-4 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Why Work With Me
        </p>

        <h2
          className="mx-auto max-w-[680px] text-[34px] leading-[1.1] text-text md:text-[50px]"
          style={{ fontFamily: "var(--font-dm-serif), serif" }}
        >
          A website that&apos;s yours to own and yours to run.
        </h2>

        {/* CENTERED STACKED POINTS WITH SPACE */}
        <div className="mt-16 flex flex-col gap-10 text-left sm:gap-12">
          {POINTS.map((point) => (
            <div
              key={point.title}
              className="mx-auto flex w-full max-w-[620px] items-start gap-5"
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
                  className={`text-[18px] font-semibold ${
                    point.highlight ? "text-accent" : "text-text"
                  }`}
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {point.title}
                </h3>
                <p
                  className="mt-2 text-[14.5px] leading-[1.7] text-muted"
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
