const ITEMS = [
  { label: "FOCUS", value: "Business Sites & Online Stores" },
  { label: "OWNERSHIP", value: "100% Yours — No Monthly Fees" },
  { label: "PERFORMANCE", value: "Fast, Mobile-First, Found on Google" },
  { label: "DELIVERY", value: "Worldwide · Remote" },
  { label: "PRICING", value: "One-Time Build · Zero Lock-In" },
  { label: "SUPPORT", value: "Easy to Run & Update Yourself" },
];

export function MarqueeStrip() {
  return (
    <div className="relative w-full overflow-hidden border-y border-line bg-bg py-4 text-text transition-colors duration-300">
      <div className="animate-marquee flex w-max whitespace-nowrap">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <div
            key={i}
            className="mx-8 inline-flex items-baseline gap-3"
          >
            <span
              className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              {item.label}
            </span>
            <span
              className="text-[13.5px] font-medium text-text"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              {item.value}
            </span>
            <span className="ml-6 inline-block h-1 w-1 rounded-full bg-accent" />
          </div>
        ))}
      </div>
    </div>
  );
}
