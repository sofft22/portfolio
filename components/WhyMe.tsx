import { Zap, Smartphone, Search, ShieldCheck } from "lucide-react";

const REASONS = [
  { icon: Zap, title: "Loads Fast", desc: "Built with modern tech so your customers never wait around." },
  { icon: Smartphone, title: "Mobile-First", desc: "Most people visit on their phones — your site is built for that first." },
  { icon: Search, title: "Found on Google", desc: "Clean structure and SEO basics so customers can actually find you." },
  { icon: ShieldCheck, title: "You Own Everything", desc: "Your domain, your code, your content — no lock-in, no hidden fees." },
];

export function WhyMe() {
  return (
    <section className="w-full border-t border-[#2C1A1D]/10 bg-[#FBF9F5]">
      <div className="mx-auto max-w-[1100px] px-6 py-16 md:py-24">
        <div className="mb-12 text-center">
          <h2
            className="text-[32px] leading-tight text-[#2C1A1D] md:text-[44px]"
            style={{ fontFamily: "var(--font-dm-serif), serif" }}
          >
            Why work with me
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r) => (
            <div key={r.title} className="text-center">
              <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-white border border-[#2C1A1D]/10">
                <r.icon className="h-5 w-5 text-[#2C1A1D]" />
              </div>
              <h3
                className="mb-2 text-[16px] font-semibold text-[#2C1A1D]"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                {r.title}
              </h3>
              <p
                className="text-[13px] leading-relaxed text-[#2C1A1D]/65"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
