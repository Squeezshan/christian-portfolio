import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
// import Experience from "@/components/Experience"; // Remove this
import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-[#b8f2e6]/30 selection:text-[#b8f2e6]">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        {/* <Experience /> */} {/* Remove this line */}
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}
