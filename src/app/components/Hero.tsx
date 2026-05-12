"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a] text-neutral-200">
      
      {/* Efeito de brilho de fundo (Glow) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container px-6 mx-auto relative z-10 pt-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          {/* Coluna do Texto */}
          <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left">
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
            >
              <Terminal size={16} className="text-emerald-400" />
              <span className="text-sm font-medium tracking-wide">
                Estudante de Engenharia de Software
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight"
            >
              Construindo <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-cyan-500">plataformas SaaS</span> escaláveis.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-neutral-400 mb-10 max-w-2xl leading-relaxed"
            >
              Desenvolvedor focado em transformar lógica em produtos digitais de alto desempenho usando Next.js e TypeScript.
            </motion.p>

            {/* Botões CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              {/* TROCAMOS <Link> POR <a> AQUI 👇 */}
              <a 
                href="#projetos" 
                className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-neutral-950 font-semibold rounded-lg transition-all"
              >
                Ver Projetos
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              
              {/* Ícones de Redes */}
              <div className="flex items-center gap-4 w-full sm:w-auto mt-4 sm:mt-0">
                <Link href="https://www.linkedin.com/in/samuel-barros-846006360/" target="_blank" className="flex items-center justify-center p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all w-full sm:w-auto text-neutral-300 hover:text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Coluna da Imagem */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-5 flex justify-center items-center relative order-first md:order-last"
          >
            <div className="absolute inset-0 bg-emerald-500/10 rounded-full blur-3xl" />
            
            <div className="relative w-72 h-72 md:w-full md:h-full max-w-sm aspect-square">
              <Image
                src="/hero.jpeg" 
                alt="Sua Foto de Perfil Profissional"
                fill
                priority
                className="object-cover rounded-3xl border-2 border-white/10 shadow-2xl"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}