"use client";

import { motion } from "framer-motion";
import { BookText, ChevronRight, Cpu, Zap } from "lucide-react";
import Link from "next/link";

const notes = [
  {
    slug: "ia-alem-do-prompt",
    title: "IA além do Prompt: Estruturando o QuizDev",
    excerpt: "Como utilizei modelos de linguagem para transformar materiais brutos em objetos JSON tipados, garantindo a integridade dos quizzes e flashcards.",
    tag: "Inteligência Artificial",
    icon: <Cpu size={20} className="text-emerald-400" />
  },
  {
    slug: "engenharia-de-negocios",
    title: "Engenharia x Negócios: O cálculo do ROI no SaaS",
    excerpt: "Aplicando conceitos de VPL e Payback para priorizar o desenvolvimento de novas funcionalidades na versão 2.0 da plataforma.",
    tag: "Estratégia",
    icon: <Zap size={20} className="text-cyan-400" />
  }
];

export default function Notes() {
  return (
    <div className="container mx-auto max-w-5xl">
      <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-200 mb-4">
            Engineering Notes
          </h2>
          <p className="text-neutral-400 text-lg max-w-xl">
            Reflexões curtas sobre desafios técnicos, arquitetura de software e a construção de produtos digitais.
          </p>
        </div>
        <div className="flex items-center gap-2 text-emerald-400 font-medium">
          <BookText size={20} />
          <span>Micro-blog técnico</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {notes.map((note, index) => (
          <Link href={`/notes/${note.slug}`} key={note.slug}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-neutral-900 border border-white/5 shrink-0">
                    {note.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold uppercase tracking-widest text-emerald-500/80">
                        {note.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-neutral-200 group-hover:text-emerald-400 transition-colors mb-2">
                      {note.title}
                    </h3>
                    <p className="text-neutral-400 text-sm leading-relaxed text-justify max-w-3xl">
                      {note.excerpt}
                    </p>
                  </div>
                </div>
                <div className="hidden md:block">
                  <ChevronRight className="text-neutral-700 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}