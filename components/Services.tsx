import { Globe, ShoppingBag, CalendarCheck, Check } from "lucide-react";

const SERVICES = [
  {
    icon: Globe,
    title: "Landing Pages",
    desc: "A clean, professional website that makes your business look serious and easy to contact.",
    forWho: [
      "Service businesses",
      "Restaurants & local shops",
      "Personal brands & professionals",
    ],
  },
  {
    icon: ShoppingBag,
    title: "Online Stores",
    desc: "Sell your products online with secure checkout and effortless order management.",
    forWho: [
      "Bakers & food brands",
      "Fashion & beauty brands",
      "Product & retail businesses",
    ],
    featured: true,
  },
  {
    icon: CalendarCheck,
    title: "Booking Websites",
    desc: "Show your services clearly and let clients book appointments online anytime.",
    forWho: [
      "Salons & stylists",
      "Makeup artists & beauty pros",
      "Studios & consultants",
    ],
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="mx-auto w-full max-w-[1200px] scroll-mt-20 px-6 py-20 md:px-10 md:py-28"
    >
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

            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-bg text-accent">
              <service.icon className="h-5 w-5" />
            </div>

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

            <div className="mt-auto border-t border-line pt-5">
              <p
                className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-muted"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Ideal for
              </p>

              <ul className="space-y-2.5">
                {service.forWho.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[13px] leading-snug text-text/85"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                        service.featured
                          ? "bg-accent text-[#FBF9F5]"
                          : "bg-accent-soft text-accent"
                      }`}
                    >
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
