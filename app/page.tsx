import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { WhyMe } from "@/components/WhyMe";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-bg text-text">
      <Hero />
      <Services />
      <Projects />
      <WhyMe />
      <About />
      <Contact />
    </main>
  );
}
