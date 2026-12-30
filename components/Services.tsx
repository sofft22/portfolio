import { Globe, ShoppingBag, CalendarCheck } from "lucide-react";

const SERVICES = [
  {
    icon: Globe,
    title: "Landing Pages",
    desc: "A clean, professional one-page website that makes your business look serious and easy to contact.",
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
    <section
      id="services"
      className="mx-auto w-full max-w-[1200px] scroll-mt-20 px-6 py-20 md:px-10 md:py-28"
    >
      {/* CENTERED HEADER */}
      <div className="mx-auto mb-16 max-w-[640px] text-center">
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
        <p
          className="mx-auto mt-4 max-w-[440px] text-[14.5px] leading-relaxed text-muted"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          Simple, reliable websites built around what your business actually needs.
        </p>
      </div>

      {/* SPACIOUS 3-COLUMN LAYOUT */}
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className="flex flex-col items-center text-center md:items-start md:text-left"
          >
            {/* ICON */}
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-accent">
              <service.icon className="h-5 w-5" />
            </div>

            {/* TITLE + BADGE */}
            <div className="mb-3 flex items-center gap-2.5">
              <h3
                className="text-[24px] leading-tight text-text"
                style={{ fontFamily: "var(--font-dm-serif), serif" }}
              >
                {service.title}
              </h3>
              {service.featured && (
                <span
                  className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-accent"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Popular
                </span>
              )}
            </div>

            {/* DESCRIPTION */}
            <p
              className="mb-6 max-w-[320px] text-[14px] leading-[1.7] text-muted"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              {service.desc}
            </p>

            {/* SIMPLE LIST */}
            <ul className="w-full max-w-[300px] space-y-2.5 border-t border-line pt-5 text-left">
              {service.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[13px] leading-snug text-text/85"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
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
