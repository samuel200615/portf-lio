"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import Link from "next/link";

const content = {
  "ia-alem-do-prompt": {
    title: "IA além do Prompt: Estruturando o QuizDev",
    date: "Maio, 2026",
    readTime: "4 min",
    body: `
      O desafio do QuizDev não era apenas gerar perguntas, mas garantir que a Inteligência Artificial entregasse dados prontos para o consumo da aplicação. 
      
      Em vez de lidar com textos genéricos, implementamos um fluxo de 'Structured Outputs'. Através de engenharia de prompts e validação com Zod no backend, forçamos a IA a retornar objetos JSON estritamente tipados. 
      
      Isso significa que cada alternativa, explicação e dica gerada já chega ao front-end validada, eliminando erros de renderização e garantindo uma experiência fluida para o professor. A engenharia de software aqui serviu como a camada de segurança para a criatividade dos modelos de linguagem.
    `
  },
  "engenharia-de-negocios": {
    title: "Engenharia x Negócios: O cálculo do ROI no SaaS",
    date: "Abril, 2026",
    readTime: "5 min",
    body: `
      Desenvolver software é gerir recursos escassos. Para a versão 2.0 do QuizDev, decidimos abandonar a intuição e abraçar a Engenharia Econômica. 
      
      Utilizamos métricas como VPL (Valor Presente Líquido) e ROI (Retorno sobre Investimento) para priorizar o roadmap. Cada funcionalidade planejada passou por uma análise de payback: quanto tempo de desenvolvimento versus o potencial de retenção de usuários pagantes.
      
      Essa mentalidade de engenharia de produto garante que a energia da equipe de desenvolvimento seja gasta no que realmente move o ponteiro do negócio, transformando linhas de código em ativos financeiros reais.
    `
  }
};

export default function NotePage() {
  const { slug } = useParams();
  const note = content[slug as keyof typeof content];

  if (!note) return <div className="text-white text-center py-20">Nota não encontrada.</div>;

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-neutral-300 py-24 px-6">
      <div className="container mx-auto max-w-3xl">
        <Link href="/" className="flex items-center gap-2 text-emerald-400 mb-12 hover:underline">
          <ArrowLeft size={18} /> Voltar ao portfólio
        </Link>
        
        <motion.article 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="text-justify"
        >
          <div className="flex gap-4 text-sm text-neutral-500 mb-6">
            <span className="flex items-center gap-1"><Calendar size={14} /> {note.date}</span>
            <span className="flex items-center gap-1"><Clock size={14} /> {note.readTime}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-neutral-100 mb-10 leading-tight">
            {note.title}
          </h1>
          
          <div className="text-lg leading-relaxed space-y-6">
            {note.body.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </motion.article>
      </div>
    </main>
  );
}