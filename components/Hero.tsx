const ITEMS = [
  "You own the website — 100% yours",
  "No monthly hosting fees",
  "No hidden plugin subscriptions",
  "Update & run it yourself easily",
  "Loads fast on every phone",
  "Built so customers find you on Google",
  "One-time build — zero lock-in",
  "Made to turn visitors into buyers",
];

export function MarqueeStrip() {
  return (
    <div className="relative w-full overflow-hidden border-y border-line bg-deep py-3.5 text-[#FBF9F5]">
      <div className="animate-marquee flex w-max whitespace-nowrap">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span
            key={i}
            className="mx-6 inline-flex items-center gap-6 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FBF9F5]/90"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}
