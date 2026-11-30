import Navbar from "../components/Navbar"
import Hero from "../components/section/Hero"
import Skills from "@/components/section/Skills"
import Experience from "@/components/section/Experience"
import Project from "@/components/section/Project"
import Resume from "@/components/section/Resume"
import Contact from "@/components/section/Contact"
import BackToTop from "@/components/BackToTop"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[linear-gradient(to_right,rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.035)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:44px_44px] print:bg-none">
      <Navbar />
      <Hero />
      <Skills />
      <Experience />
      <Project />
      <Resume />
      <Contact />
      <BackToTop />
    </main>
  )
}
