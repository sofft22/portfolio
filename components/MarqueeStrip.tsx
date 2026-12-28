const ITEMS = [
  "You own the website — 100%",
  "No monthly hosting fees",
  "No plugin subscriptions",
  "Operate & update it yourself",
  "Fast, mobile-first, SEO-ready",
  "One-time build — no lock-in",
  "Built on Next.js & Cloudflare",
];

export function MarqueeStrip() {
  return (
    <div className="relative w-full overflow-hidden border-y border-line bg-deep py-3.5 text-[#FBF9F5]">
      <div className="animate-marquee flex w-max whitespace-nowrap">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span
            key={i}
            className="mx-6 inline-flex items-center gap-6 text-[11px] font-bold uppercase tracking-[0.22em] text-[#FBF9F5]/90"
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
