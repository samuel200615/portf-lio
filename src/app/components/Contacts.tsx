"use client";

import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  return (
    <div className="container mx-auto max-w-4xl pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-neutral-200 mb-6">
          Vamos construir algo?
        </h2>
        <p className="text-neutral-100 text-lg max-w-xl">
          Seja para discutir o desenvolvimento de um novo produto SaaS, a arquitetura de uma plataforma ou uma nova oportunidade, minha caixa de entrada está aberta.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
        {/* Card E-mail */}
        <Link 
          href="mailto:samuelbarros200615@gmail.com"
          className="group flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
        >
          <div className="p-4 rounded-full bg-amber-500/10 text-amber-400 group-hover:scale-110 transition-transform">
            <Mail size={28} />
          </div>
          <div>
            <span className="block text-neutral-400 text-sm mb-1">E-mail</span>
            <span className="text-neutral-200 font-medium text-lg">Contato Direto</span>
          </div>
        </Link>

        {/* Card Localização / Info */}
        <div className="flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10">
          <div className="p-4 rounded-full bg-white/5 text-neutral-400">
            <MapPin size={28} />
          </div>
          <div>
            <span className="block text-neutral-400 text-sm mb-1">Base</span>
            <span className="text-neutral-200 font-medium text-lg">Bahia, Brasil</span>
          </div>
        </div>
      </div>

      {/* Footer Minimalista */}
      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-neutral-500 text-sm">
        <p>© 2026. Desenvolvido com Next.js.</p>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          
          <Link href="https://www.linkedin.com/in/samuel-barros-846006360/" target="_blank" className="hover:text-amber-400 transition-colors">
            LinkedIn
          </Link>
        </div>
      </div>
    </div>
  );
}