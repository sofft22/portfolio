import { Globe, ShoppingBag, Wrench } from "lucide-react";

const SERVICES = [
  {
    icon: Globe,
    title: "Business Websites",
    desc: "A clean, professional website that tells people who you are, what you do, and how to reach you — built to load fast and look great on every phone.",
    points: ["Landing pages", "Company websites", "Booking pages"],
  },
  {
    icon: ShoppingBag,
    title: "Online Stores",
    desc: "Sell your products online with a store built for real orders — product pages, cart, secure payments, delivery options, and order management.",
    points: ["Product catalog", "Stripe payments", "Order dashboard"],
  },
  {
    icon: Wrench,
    title: "Custom Builds & Fixes",
    desc: "Need something specific — a custom feature, an API integration, or an existing site that's slow or broken? I build it or fix it.",
    points: ["Feature builds", "API integrations", "Performance fixes"],
  },
];

export function Services() {
  return (
    <section id="services" className="mx-auto w-full max-w-[1200px] px-6 py-16 md:py-24">
      <div className="mb-12 text-center">
        <p
          className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#2C1A1D]/50"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          What I Do
        </p>
        <h2
          className="text-[36px] leading-tight text-[#2C1A1D] md:text-[52px]"
          style={{ fontFamily: "var(--font-dm-serif), serif" }}
        >
          Services
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className="flex flex-col rounded-2xl border border-[#2C1A1D]/10 bg-white p-7 shadow-sm"
          >
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#FBF9F5] border border-[#2C1A1D]/10">
              <service.icon className="h-5 w-5 text-[#2C1A1D]" />
            </div>
            <h3
              className="mb-3 text-[22px] text-[#2C1A1D]"
              style={{ fontFamily: "var(--font-dm-serif), serif" }}
            >
              {service.title}
            </h3>
            <p
              className="mb-5 flex-1 text-[13px] leading-relaxed text-[#2C1A1D]/70"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              {service.desc}
            </p>
            <ul className="space-y-1.5">
              {service.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-[12px] text-[#2C1A1D]/80"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  <span className="h-1 w-1 rounded-full bg-[#2C1A1D]/40" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
