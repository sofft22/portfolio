import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { WhyMe } from "@/components/WhyMe";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#FBF9F5]">
      <Hero />
      <Services />
      <Projects />
      <WhyMe />
      <About />
      <Contact />
      {/* Footer is rendered in layout.tsx — do NOT put it here */}
    </main>
  );
}
