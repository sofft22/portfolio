import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FBF9F5] text-[#2C1A1D] overflow-x-hidden">
      <Hero />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
