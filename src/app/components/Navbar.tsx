"use function"; // Corrigindo para o padrão Next.js: "use client"
"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const navItems = [
    { name: "Início", href: "#" },
    { name: "Projetos", href: "#projetos" },
    { name: "Stack", href: "#stack" },
    { name: "Contato", href: "#contato" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0, x: "-50%" }}
      animate={{ y: 0, opacity: 1, x: "-50%" }}
      transition={{ duration: 0.5, delay: 0.5 }}
      // fixed no topo, centralizado no eixo X, acima de todos os elementos (z-50)
      className="fixed top-6 left-1/2 z-50 w-auto"
    >
      <div className="flex items-center justify-center gap-6 bg-neutral-950/60 backdrop-blur-md border border-white/10 px-6 py-3 rounded-full shadow-2xl">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="text-sm font-medium text-neutral-400 hover:text-emerald-400 transition-colors"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </motion.nav>
  );
}