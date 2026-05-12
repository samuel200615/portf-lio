"use client";

import { motion } from "framer-motion";
import { Braces, Cloud, Code2, Component, Database, LayoutTemplate, LineChart, Terminal } from "lucide-react";

const stack = [
  { name: "Next.js", icon: <LayoutTemplate className="text-neutral-200" size={24} /> },
  { name: "TypeScript", icon: <Braces className="text-blue-400" size={24} /> },
  { name: "React", icon: <Component className="text-cyan-400" size={24} /> },
  { name: "Node.js", icon: <Terminal className="text-green-500" size={24} /> },
  { name: "HTML & CSS", icon: <Code2 className="text-orange-400" size={24} /> },
  { name: "Arquitetura SaaS", icon: <Cloud className="text-emerald-400" size={24} /> },
  { name: "Métricas (ROI, VPL)", icon: <LineChart className="text-purple-400" size={24} /> },
];

export default function About() {
  return (
    <div className="container mx-auto max-w-5xl text-justify">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Coluna 1: Sobre Mim */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-200 mb-6">
            Engenharia por trás da interface.
          </h2>
          <div className="space-y-4 text-neutral-400 text-lg leading-relaxed">
            <p>
              Desenvolvedor de produtos digitais com base na Bahia. Como estudante de Engenharia de Software, concilio o rigor acadêmico de estruturas de dados com a aplicação prática na criação de plataformas reais.
            </p>
            <p>
              Minha filosofia de desenvolvimento é simples: traduzir a complexidade do código em interfaces claras e intuitivas. Uso o <strong>Next.js</strong> e o <strong>TypeScript</strong> como base absoluta de arquitetura e documentação para garantir performance extrema e escalabilidade desde o dia zero.
            </p>
            <p>
              Entendo o software não apenas como código, mas como negócio. Por isso, aplico uma disciplina rigorosa para arquitetar soluções que façam sentido financeiro e operacional para o usuário final.
            </p>
          </div>
        </motion.div>

        {/* Coluna 2: Tech Stack Grid Corrigida */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          // Ajustado: grid-cols-1 por padrão, sm:grid-cols-2 para telas maiores
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {stack.map((tech) => (
            <div 
              key={tech.name}
              className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors min-w-0"
            >
              {/* shrink-0 impede o ícone de amassar */}
              <div className="p-2 rounded-xl bg-neutral-900 border border-white/5 shadow-inner shrink-0">
                {tech.icon}
              </div>
              {/* truncate ou wrap para o texto não vazar */}
              <span className="font-medium text-neutral-300 truncate sm:whitespace-normal">
                {tech.name}
              </span>
            </div>
          ))}
          
          {/* Card de Destaque Fechando o Grid */}
          <div className="col-span-1 sm:col-span-2 p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between mt-2">
            <div>
              <span className="block text-emerald-400 font-semibold mb-1">Evolução Contínua</span>
              <span className="text-sm text-neutral-400">Sempre integrando novas tecnologias e métricas de conversão.</span>
            </div>
            <Database className="text-emerald-500/50 hidden sm:block" size={40} />
          </div>
        </motion.div>

      </div>
    </div>
  );
}