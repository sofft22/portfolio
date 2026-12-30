import { Globe, ShoppingBag, CalendarCheck, Check } from "lucide-react";

const SERVICES = [
  {
    icon: Globe,
    title: "Landing Pages",
    desc: "A clean, high-impact one-page website that makes your business look serious and easy to contact.",
    points: [
      "1-page business website",
      "Contact & WhatsApp buttons",
      "Fast, mobile-ready & found on Google",
    ],
  },
  {
    icon: ShoppingBag,
    title: "Online Stores",
    desc: "Sell your products online with secure checkout and effortless order management.",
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
    desc: "Show your services clearly and let clients book appointments online anytime.",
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
      {/* HEADER */}
      <div className="mx-auto mb-14 max-w-[620px] text-center">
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

      {/* CARDS */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className={`relative flex flex-col rounded-2xl border p-7 transition-all duration-300 md:p-8 ${
              service.featured
                ? "border-accent/50 bg-surface shadow-[0_10px_40px_var(--accent-soft)]"
                : "border-line bg-surface hover:border-accent/30"
            }`}
          >
            {service.featured && (
              <span
                className="absolute right-5 top-5 rounded-full bg-accent px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#FBF9F5]"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Most Popular
              </span>
            )}

            {/* ICON */}
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-bg text-accent">
              <service.icon className="h-5 w-5" />
            </div>

            {/* TITLE + DESC */}
            <h3
              className="mb-3 text-[24px] leading-tight text-text"
              style={{ fontFamily: "var(--font-dm-serif), serif" }}
            >
              {service.title}
            </h3>

            <p
              className="mb-6 text-[14px] leading-[1.7] text-muted"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              {service.desc}
            </p>

            {/* BULLETS */}
            <ul className="mt-auto space-y-3 border-t border-line pt-5">
              {service.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[13px] leading-snug text-text/85"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                      service.featured
                        ? "bg-accent text-[#FBF9F5]"
                        : "bg-accent-soft text-accent"
                    }`}
                  >
                    <Check className="h-2.5 w-2.5" />
                  </span>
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
