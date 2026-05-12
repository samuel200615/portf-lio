import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://samuelbarros.dev.br"),
  title: "Samuel Barros | Engenharia, Produto e Escala",
  description: "Engenheiro de Software focado em plataformas SaaS escaláveis, IA e métricas de negócio.",
  keywords: ["Engenharia de Software", "Next.js", "SaaS", "TypeScript", "Desenvolvedor Full Stack", "Bahia"],
  authors: [{ name: "Samuel Barros" }],
  openGraph: {
    title: "Samuel Barros | Portfólio Profissional",
    description: "Construindo o futuro através de código sólido e visão de produto.",
    url: "https://samuelbarros.dev.br",
    siteName: "Samuel Barros Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samuel Barros | Portfólio",
    description: "Engenharia de Software e Produtos Digitais.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}