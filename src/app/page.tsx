import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { EducationTeaching } from "@/components/sections/EducationTeaching";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience>
        <EducationTeaching />
      </Experience>
      <Projects />
      <Services />
      <Approach />
      <Contact />
    </>
  );
}
