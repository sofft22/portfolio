import { Globe, ShoppingBag, CalendarCheck } from "lucide-react";

const SERVICES = [
  {
    icon: Globe,
    title: "Landing Pages",
    desc: "A clean, high-impact website that tells people who you are, what you offer, and makes it effortless for them to contact or buy from you.",
    points: [
      "1-page business websites",
      "Clear call-to-action & contact forms",
      "Loads fast & looks great on phones",
    ],
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce Stores",
    desc: "Sell your products online with a store built for real orders — product pages, cart, secure card payments, delivery options, and an order dashboard.",
    points: [
      "Product catalog & variations",
      "Stripe / Paystack checkout",
      "Automated order management",
    ],
    featured: true,
  },
  {
    icon: CalendarCheck,
    title: "Booking Websites",
    desc: "Let clients see your services, transparent pricing, and book appointments or sessions online without back-and-forth messages.",
    points: [
      "Service menus & pricing",
      "Online booking & deposits",
      "Customer reminders & details",
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="mx-auto w-full max-w-[1280px] scroll-mt-20 px-6 py-20 md:px-10 md:py-28">
      <div className="mb-14 text-center">
        <p
          className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-accent"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          What I Do
        </p>
        <h2
          className="text-[38px] leading-[1.05] text-text md:text-[54px]"
          style={{ fontFamily: "var(--font-dm-serif), serif" }}
        >
          Services
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className={`relative flex flex-col rounded-2xl border p-7 transition-colors md:p-8 ${
              service.featured
                ? "border-accent/50 bg-surface shadow-[0_0_40px_var(--accent-soft)]"
                : "border-line bg-surface"
            }`}
          >
            {service.featured && (
              <span
                className="absolute right-6 top-6 rounded-full bg-accent-soft px-3 py-1 text-[9.5px] font-bold uppercase tracking-[0.18em] text-accent"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Most Popular
              </span>
            )}

            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-bg">
              <service.icon className="h-5 w-5 text-accent" />
            </div>

            <h3
              className="mb-3 text-[24px] text-text"
              style={{ fontFamily: "var(--font-dm-serif), serif" }}
            >
              {service.title}
            </h3>

            <p
              className="mb-6 flex-1 text-[14px] leading-[1.7] text-muted"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              {service.desc}
            </p>

            <ul className="mb-7 space-y-2.5 border-t border-line pt-5">
              {service.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 text-[13px] text-text/85"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {point}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="mt-auto inline-flex items-center justify-between rounded-full border border-line px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.16em] text-text transition-colors hover:border-accent hover:bg-accent hover:text-[#FBF9F5]"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Start a Project <span>→</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
