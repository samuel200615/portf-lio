"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Brain, CheckCircle2, CircleDashed, ExternalLink } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "QuizDev",
    description: "Plataforma educacional inteligente projetada para facilitar o dia a dia de alunos e professores. A Inteligência Artificial é utilizada para ler materiais de base e transformar o conteúdo automaticamente em quizzes, flashcards e guias de revisão completos. Isso poupa horas de planejamento manual e entrega uma experiência de aprendizado fluida e direta. Toda a interface foi construída para ser rápida e acessível. A versão 2.0 tem lançamento previsto para fevereiro de 2027.",
    tags: ["Next.js", "TypeScript", "IA Integrada", "SaaS"],
    icon: <Brain className="text-emerald-400" size={32} />,
    colSpan: "md:col-span-3",
    link: "https://quizdev.com.br", 
    roadmap: [
      { step: "MVP Validado", status: "done", date: "Jan 2026" },
      { step: "Refatoração de Arquitetura", status: "current", date: "Mai 2026" },
      { step: "Novas Features IA", status: "upcoming", date: "Nov 2026" },
      { step: "Lançamento v2.0", status: "upcoming", date: "Fev 2027" },
    ]
  }
];

export default function Projects() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {projects.map((project, index) => (
        <motion.div
          key={project.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className={`group relative p-8 md:p-12 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors overflow-hidden ${project.colSpan}`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-8">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                {project.icon}
              </div>
              <Link 
                href={project.link}
                target="_blank"
                className="p-3 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-all hover:bg-emerald-500 hover:text-neutral-950"
              >
                <ArrowUpRight size={24} />
              </Link>
            </div>

            <h3 className="text-3xl font-bold text-neutral-200 mb-4">
              {project.title}
            </h3>
            
            <p className="text-neutral-400 text-lg leading-relaxed mb-10 text-justify">
              {project.description}
            </p>

            {/* --- SEÇÃO ROADMAP ADICIONADA AQUI --- */}
            <div className="mb-10 pt-8 border-t border-white/5">
              <h4 className="text-sm font-semibold text-neutral-300 tracking-wider uppercase mb-6">
                Roadmap do Produto
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {project.roadmap.map((item, i) => (
                  <div key={i} className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      {item.status === "done" ? (
                        <CheckCircle2 size={18} className="text-emerald-500" />
                      ) : item.status === "current" ? (
                        <CircleDashed size={18} className="text-cyan-400 animate-pulse" />
                      ) : (
                        <CircleDashed size={18} className="text-neutral-600" />
                      )}
                      <div className={`h-[1px] flex-grow ${item.status === 'upcoming' ? 'bg-neutral-800' : 'bg-white/10'}`} />
                    </div>
                    <div>
                      <span className={`block text-sm font-medium ${item.status === 'upcoming' ? 'text-neutral-500' : 'text-neutral-200'}`}>
                        {item.step}
                      </span>
                      <span className="text-xs text-neutral-500">{item.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* ------------------------------------- */}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-auto">
              <div className="flex flex-wrap gap-3">
                {project.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="px-4 py-2 text-sm font-medium text-neutral-300 bg-neutral-900/50 border border-white/5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <Link
                href={project.link}
                target="_blank"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-neutral-950 font-semibold rounded-xl transition-all"
              >
                Acessar Plataforma
                <ExternalLink size={18} />
              </Link>
            </div>

          </div>
        </motion.div>
      ))}
    </div>
  );
}