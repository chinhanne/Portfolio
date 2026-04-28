import Navbar from "../components/Navbar"
import Hero from "../components/section/Hero"
import Project from "@/components/section/Project";
import Skills from "@/components/section/Skills";
import Resume from "@/components/section/Resume";
import Contact from "@/components/section/Contact";

export default function Home() {
  return (
      <main className="h-screen overflow-y-scroll snap-y snap-mandatory "> 

      <Navbar />

      <Hero/>

      <Skills/>

      <Project/>

      <Resume/>

      <Contact/>

    </main>
  );
}
