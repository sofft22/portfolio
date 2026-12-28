import { Globe, ShoppingBag, CalendarCheck } from "lucide-react";

const SERVICES = [
  {
    icon: Globe,
    title: "Landing Pages",
    desc: "A clean, professional website that makes your business look serious and easy to contact.",
    points: [
      "1-page business site",
      "Contact & WhatsApp button",
      "Fast, mobile-ready & found on Google",
    ],
  },
  {
    icon: ShoppingBag,
    title: "Online Stores",
    desc: "Sell your products online with secure checkout and simple order management.",
    points: [
      "Products, prices & variations",
      "Card payments (Stripe / Paystack)",
      "Upload products yourself via dashboard",
    ],
    featured: true,
  },
  {
    icon: CalendarCheck,
    title: "Booking Websites",
    desc: "Show your services and let clients book appointments online anytime.",
    points: [
      "Services & pricing list",
      "Online booking & deposits",
      "Update services & photos yourself",
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="mx-auto w-full max-w-[1280px] scroll-mt-20 px-6 py-20 md:px-10 md:py-28">
      <div className="mb-12 text-center">
        <p
          className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          What I Do
        </p>
        <h2
          className="text-[36px] leading-[1.05] text-text md:text-[52px]"
          style={{ fontFamily: "var(--font-dm-serif), serif" }}
        >
          Services
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className={`relative flex flex-col rounded-2xl border p-7 transition-colors ${
              service.featured
                ? "border-accent/50 bg-surface shadow-[0_0_35px_var(--accent-soft)]"
                : "border-line bg-surface"
            }`}
          >
            {service.featured && (
              <span
                className="absolute right-5 top-5 rounded-full bg-accent-soft px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-accent"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Most Popular
              </span>
            )}

            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg">
              <service.icon className="h-5 w-5 text-accent" />
            </div>

            <h3
              className="mb-2.5 text-[22px] text-text"
              style={{ fontFamily: "var(--font-dm-serif), serif" }}
            >
              {service.title}
            </h3>

            <p
              className="mb-5 flex-1 text-[13.5px] leading-[1.65] text-muted"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              {service.desc}
            </p>

            <ul className="space-y-2 border-t border-line pt-4">
              {service.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-[12.5px] text-text/85"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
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
