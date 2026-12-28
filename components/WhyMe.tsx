import { Check } from "lucide-react";

const POINTS = [
  {
    title: "No recurring hosting fees",
    desc: "No expensive website platforms or unnecessary monthly hosting subscriptions. Get a website built with a stack designed to keep ongoing costs low.",
  },
  {
    title: "Manage it yourself",
    desc: "Your website comes with its own admin dashboard. Add products, update prices, upload images, edit services and manage your content whenever you need to.",
    highlight: true,
  },
  {
    title: "Designed for your business",
    desc: "Every website is built around your brand, your services and the way your customers shop, book or get in touch. No one-size-fits-all designs.",
  },
  {
    title: "Full control, no lock-in",
    desc: "Your website and its content remain yours. You're not tied to a website builder or dependent on a developer for everyday updates.",
  },
];

export function WhyMe() {
  return (
    <section className="w-full border-t border-line bg-bg transition-colors duration-300">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:items-center lg:gap-16">
        
        {/* LEFT — EYEBROW + HEADING ONLY */}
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
                  className="mt-1 max-w-[540px] text-[13.5px] leading-[1.65] text-muted"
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
