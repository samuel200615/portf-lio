"use client";

import { motion } from "framer-motion";
import {
  Brain,
  CheckCircle2,
  Circle,
  CircleDot,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type RoadmapItem = {
  step: string;
  status: "done" | "current" | "upcoming";
  date: string;
};

type QaScopeItem = {
  area: string;
  detail: string;
};

type Project = {
  title: string;
  role: string;
  statusLabel: string;
  description: string;
  tags: string[];
  icon: ReactNode;
  colSpan: string;
  link: string;
  roadmap?: RoadmapItem[];
  qaScope?: QaScopeItem[];
};

const projects: Project[] = [
  {
    title: "QuizDev",
    role: "Criador & Full Stack",
    statusLabel: "Em produção · v2.0 em 2027",
    description:
      "Plataforma educacional voltada para alunos e professores. Utiliza IA para ler materiais de base e gerar automaticamente quizzes, flashcards e guias de revisão estruturados, reduzindo horas de preparo manual. Construída com foco em velocidade, consistência dos dados e uso direto no dia a dia — com a versão 2.0 prevista para fevereiro de 2027.",
    tags: ["Next.js", "TypeScript", "IA Integrada", "SaaS"],
    icon: <Brain className="text-amber-400" size={28} />,
    colSpan: "md:col-span-3",
    link: "https://quizdev.com.br",
    roadmap: [
      { step: "MVP Validado", status: "done", date: "Jan 2026" },
      { step: "Refatoração de Arquitetura", status: "done", date: "Mai 2026" },
      { step: "Novas Features IA", status: "current", date: "Nov 2026" },
      { step: "Lançamento v2.0", status: "upcoming", date: "Fev 2027" },
    ],
  },
  {
    title: "Naveg",
    role: "Quality Assurance (QA)",
    statusLabel: "Em desenvolvimento · SaaS",
    description:
      "Sistema SaaS de agendamento e gestão para barbearias. Atuo dedicado à garantia de qualidade do produto em parceria com o time de desenvolvimento, executando testes funcionais e exploratórios de ponta a ponta para assegurar estabilidade nos fluxos críticos antes de cada entrega.",
    tags: ["QA Funcional", "Testes Exploratórios", "Jira", "Validação de Fluxos"],
    icon: <ShieldCheck className="text-amber-400" size={28} />,
    colSpan: "md:col-span-3",
    link: "https://app.naveg.tech",
    qaScope: [
      {
        area: "Autenticação & Onboarding",
        detail: "Validação de acessos, planos e configuração inicial",
      },
      {
        area: "Agenda & Dashboard",
        detail: "Testes de horários, conflitos e indicadores operacionais",
      },
      {
        area: "Clientes & Equipe",
        detail: "Auditoria de cadastros, permissões e regras de negócio",
      },
      {
        area: "Gestão de Bugs",
        detail: "Reporte estruturado, evidências e retestes via Jira",
      },
    ],
  },
];

export default function Projects() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {projects.map((project, index) => (
        <motion.article
          key={project.title}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, delay: index * 0.08 }}
          className={`group relative p-8 md:p-12 rounded-3xl bg-neutral-900/70 border border-white/10 hover:border-amber-500/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors overflow-hidden ${project.colSpan}`}
        >
          {/* Filete âmbar sutil na borda superior ao passar o mouse */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
          />

          <div className="relative z-10 flex flex-col h-full">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
              <div className="p-3.5 rounded-2xl bg-neutral-950 border border-white/10">
                {project.icon}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-xs font-semibold text-amber-300">
                  {project.role}
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-950/90 border border-white/10 text-xs font-medium text-neutral-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  {project.statusLabel}
                </span>
              </div>
            </div>

            <h3 className="text-3xl font-bold tracking-tight text-neutral-100 mb-4">
              {project.title}
            </h3>

            <p className="text-neutral-300 text-base md:text-lg leading-relaxed mb-10 max-w-3xl">
              {project.description}
            </p>

            {/* Roadmap (QuizDev) */}
            {project.roadmap && (
              <div className="mb-10 pt-8 border-t border-white/[0.07]">
                <h4 className="text-xs font-semibold text-neutral-400 tracking-widest uppercase mb-6">
                  Roadmap do Produto
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                  {project.roadmap.map((item) => (
                    <div key={item.step} className="flex flex-col gap-2.5">
                      <div className="flex items-center gap-2">
                        {item.status === "done" ? (
                          <CheckCircle2
                            size={17}
                            className="text-amber-400 shrink-0"
                          />
                        ) : item.status === "current" ? (
                          <CircleDot
                            size={17}
                            className="text-amber-300 shrink-0"
                          />
                        ) : (
                          <Circle
                            size={17}
                            className="text-neutral-700 shrink-0"
                          />
                        )}
                        <div
                          className={`h-px flex-grow ${
                            item.status === "done"
                              ? "bg-amber-500/35"
                              : "bg-white/10"
                          }`}
                        />
                      </div>
                      <div>
                        <span
                          className={`block text-sm font-medium ${
                            item.status === "upcoming"
                              ? "text-neutral-500"
                              : "text-neutral-200"
                          }`}
                        >
                          {item.step}
                        </span>
                        <span className="text-xs text-neutral-500">
                          {item.date}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Escopo de QA (Naveg) */}
            {project.qaScope && (
              <div className="mb-10 pt-8 border-t border-white/[0.07]">
                <h4 className="text-xs font-semibold text-neutral-400 tracking-widest uppercase mb-6">
                  Escopo de QA & Módulos Auditados
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                  {project.qaScope.map((item) => (
                    <div key={item.area} className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2
                          size={16}
                          className="text-amber-400 shrink-0"
                        />
                        <div className="h-px flex-grow bg-white/10" />
                      </div>
                      <div>
                        <span className="block text-sm font-medium text-neutral-200 mb-1">
                          {item.area}
                        </span>
                        <span className="block text-xs leading-relaxed text-neutral-400">
                          {item.detail}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-auto pt-2">
              <div className="flex flex-wrap gap-2.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 text-sm font-medium text-neutral-300 bg-neutral-950/80 border border-white/10 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-semibold rounded-xl transition-colors"
              >
                Acessar Plataforma
                <ExternalLink size={17} />
              </Link>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}