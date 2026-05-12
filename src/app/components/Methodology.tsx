"use client";

import { motion } from "framer-motion";
import { Search, Layers, Code2, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Descoberta & Métricas",
    description: "Análise profunda do problema e definição de viabilidade. Aqui, utilizo cálculos de ROI e VPL para garantir que o software faça sentido financeiro antes da primeira linha de código.",
    icon: <Search className="text-emerald-400" size={24} />,
  },
  {
    number: "02",
    title: "Arquitetura & Design",
    description: "Modelagem de dados e escolha da stack ideal. Estruturo a aplicação focando em escalabilidade e segurança, utilizando o que há de mais moderno no ecossistema Next.js.",
    icon: <Layers className="text-cyan-400" size={24} />,
  },
  {
    number: "03",
    title: "Desenvolvimento Ágil",
    description: "Codificação limpa com TypeScript e documentação rigorosa. O foco é transformar a lógica em interfaces intuitivas e de alta performance para o usuário final.",
    icon: <Code2 className="text-purple-400" size={24} />,
  },
  {
    number: "04",
    title: "Entrega & Evolução",
    description: "Deploy automatizado e monitoramento contínuo. O trabalho não termina no lançamento; acompanho o comportamento do produto para sugerir melhorias baseadas em dados.",
    icon: <Rocket className="text-orange-400" size={24} />,
  },
];

export default function Methodology() {
  return (
    <div className="container mx-auto max-w-5xl">
      <div className="mb-16 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-200 mb-4">
          Meu Processo de Trabalho
        </h2>
        <p className="text-neutral-400 text-lg max-w-2xl">
          Uma abordagem de engenharia focada em previsibilidade, qualidade técnica e retorno sobre o investimento.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, index) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative p-8 rounded-3xl bg-white/5 border border-white/10 overflow-hidden group hover:border-emerald-500/30 transition-colors"
          >
            {/* Número em destaque ao fundo */}
            <span className="absolute -right-4 -bottom-4 text-8xl font-bold text-white/5 select-none group-hover:text-emerald-500/10 transition-colors">
              {step.number}
            </span>

            <div className="relative z-10">
              <div className="mb-6 p-3 w-fit rounded-2xl bg-neutral-900 border border-white/5">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-neutral-200 mb-3">
                {step.title}
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed text-justify">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}