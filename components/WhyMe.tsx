import { Check } from "lucide-react";

const POINTS = [
  "No recurring hosting fees",
  "Manage it yourself via dashboard",
  "Designed around your business",
  "Full control, no lock-in",
];

export function WhyMe() {
  return (
    <section className="w-full border-t border-line bg-bg transition-colors duration-300">
      <div className="mx-auto max-w-[760px] px-6 py-20 text-center md:py-28">
        <p
          className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Why Work With Me
        </p>

        <h2
          className="mx-auto max-w-[620px] text-[34px] leading-[1.1] text-text md:text-[50px]"
          style={{ fontFamily: "var(--font-dm-serif), serif" }}
        >
          A website that&apos;s yours to own and yours to run.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-5 text-left sm:grid-cols-2 sm:gap-6">
          {POINTS.map((point, i) => (
            <div
              key={point}
              className={`flex items-center gap-4 rounded-2xl border px-6 py-5 ${
                i === 1
                  ? "border-accent/50 bg-accent-soft/40"
                  : "border-line bg-surface"
              }`}
            >
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                  i === 1
                    ? "bg-accent text-[#FBF9F5]"
                    : "border border-line bg-bg text-accent"
                }`}
              >
                <Check className="h-3.5 w-3.5" />
              </div>

              <span
                className={`text-[15px] font-semibold leading-snug ${
                  i === 1 ? "text-accent" : "text-text"
                }`}
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                {point}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
