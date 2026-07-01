import { Hero } from "@/components/hero";
import { Education } from "@/components/education";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Education />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
}
