import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Methodology from "./components/Methodology";
import About from "./components/About";
import Notes from "./components/Notes"; // <-- Importação
import Contact from "./components/Contacts";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      
      <section id="projetos" className="min-h-screen pt-24 px-6 pb-24">
        <div className="container mx-auto max-w-5xl">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-200 mb-4">
              Projetos em Destaque
            </h2>
            <p className="text-neutral-100 text-lg max-w-2xl">
              Desenvolvimento completo de ponta a ponta, com foco em estabilidade e valor agregado.
            </p>
            
          </div>
          <Projects />
        </div>
      </section>

      <section className="py-24 px-6">
        <Methodology />
      </section>

      <section id="stack" className="min-h-screen pt-24 px-6 pb-24 bg-neutral-950/50">
        <About />
      </section>

      {/* SEÇÃO DE NOTAS TÉCNICAS */}
      <section className="py-24 px-6 bg-[#0a0a0a]">
        <Notes />
      </section>

      <section id="contato" className="pt-24 px-6">
        <Contact />
      </section>
    </main>
  );
}