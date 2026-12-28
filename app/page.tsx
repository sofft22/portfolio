import { Hero } from "@/components/Hero";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { WhyMe } from "@/components/WhyMe";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-bg text-text">
      <Hero />
      <MarqueeStrip />
      <Services />
      <Projects />
      <About />
      <WhyMe />
      <FAQ />
      <Contact />
    </main>
  );
}
