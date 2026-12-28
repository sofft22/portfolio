const ITEMS = [
  { label: "Focus", value: "Business Sites & Online Stores" },
  { label: "Ownership", value: "100% Yours — No Monthly Fees" },
  { label: "Performance", value: "Fast · Mobile-First · Found on Google" },
  { label: "Delivery", value: "Worldwide · Remote" },
  { label: "Pricing", value: "One-Time Build · Zero Lock-In" },
  { label: "Support", value: "Easy to Run & Update Yourself" },
];

export function MarqueeStrip() {
  return (
    <div className="relative w-full overflow-hidden border-y border-line bg-surface-alt py-5 text-text transition-colors duration-300 dark:bg-[#1F100C]">
      <div className="animate-marquee flex w-max items-center whitespace-nowrap">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <div
            key={i}
            className="mx-8 inline-flex flex-col justify-center border-l border-line pl-6 sm:mx-10"
          >
            <span
              className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              {item.label}
            </span>
            <span
              className="mt-1.5 text-[13.5px] font-medium text-text sm:text-[14.5px]"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
