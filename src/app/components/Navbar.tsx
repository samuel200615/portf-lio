"use client";

import { motion } from "framer-motion";

const navItems = [
  { name: "Início", href: "#" },
  { name: "Projetos", href: "#projetos" },
  { name: "Stack", href: "#stack" },
  { name: "Contato", href: "#contato" },
];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0, x: "-50%" }}
      animate={{ y: 0, opacity: 1, x: "-50%" }}
      transition={{ duration: 0.35, delay: 0.1 }}
      className="fixed top-5 left-1/2 z-50 w-auto max-w-[calc(100vw-2rem)]"
    >
      <div className="flex items-center justify-center gap-1 sm:gap-2 bg-neutral-900/80 backdrop-blur-md border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)] px-2.5 py-2 rounded-full">
        <span
          aria-hidden="true"
          className="hidden sm:block h-2 w-2 rounded-full bg-amber-500 ml-2.5 mr-1 shrink-0"
        />

        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="whitespace-nowrap px-3.5 py-1.5 rounded-full text-sm font-medium text-neutral-400 hover:text-amber-400 hover:bg-white/[0.05] transition-colors"
          >
            {item.name}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}