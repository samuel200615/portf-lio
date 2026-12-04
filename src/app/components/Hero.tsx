"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a] text-neutral-200">
      {/* Textura de grid sutil + luz ambiente quente */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_45%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/4 h-96 w-96 rounded-full bg-amber-500/[0.06] blur-[120px]"
      />

      <div className="container px-6 mx-auto relative z-10 pt-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          {/* Coluna do Texto */}
          <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-neutral-900/90 border border-white/10 mb-8"
            >
              <Terminal size={15} className="text-amber-400" />
              <span className="text-sm font-medium tracking-wide text-neutral-300">
                Engenharia de Software · Full Stack
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.08]"
            >
              Construindo{" "}
              <span className="text-amber-400">plataformas SaaS</span>{" "}
              escaláveis.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.16 }}
              className="text-lg md:text-xl text-neutral-100 mb-10 max-w-2xl leading-relaxed"
            >
              Desenvolvedor focado em arquitetura limpa e produtos digitais
              reais, construídos de ponta a ponta com Next.js e TypeScript.
            </motion.p>

            {/* Botões CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.24 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <a
                href="#projetos"
                className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-semibold rounded-xl transition-colors"
              >
                Ver Projetos
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>

              <div className="flex items-center gap-4 w-full sm:w-auto mt-2 sm:mt-0">
                <Link
                  href="https://www.linkedin.com/in/samuel-barros-846006360/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Samuel Barros"
                  className="flex items-center justify-center p-4 bg-neutral-900/80 hover:bg-neutral-800 border border-white/10 hover:border-amber-500/40 rounded-xl transition-colors w-full sm:w-auto text-neutral-300 hover:text-amber-400"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Coluna da Imagem */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="md:col-span-5 flex justify-center items-center relative order-first md:order-last"
          >
            <div className="relative w-72 h-72 md:w-full md:h-full max-w-sm aspect-square">
              {/* Moldura deslocada sutil no lugar do glow genérico */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border border-amber-500/20 bg-amber-500/[0.03]"
              />

              <Image
                src="/hero.jpeg"
                alt="Samuel Barros"
                fill
                priority
                className="relative z-10 object-cover rounded-3xl border border-white/15 shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}