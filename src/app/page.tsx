import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Particles } from "@/components/layout/particles";
import { GridBackground } from "@/components/layout/grid-background";
import { AuroraBackground } from "@/components/layout/aurora-background";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Expertise } from "@/components/sections/expertise";
import { Projects } from "@/components/sections/projects";
import { Resume } from "@/components/sections/resume";
import { Contact } from "@/components/sections/contact";
import { AIAssistant } from "@/components/ai-chat/ai-assistant";

export default function Home() {
  return (
    <>
      <Particles />
      <GridBackground />
      <AuroraBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Expertise />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <AIAssistant />
    </>
  );
}
