import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Menu from "@/components/menu";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bastet — Plataforma de Cursos",
  description: "Aprenda algo novo. Inscreva-se nos melhores cursos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className={inter.className}>
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
            <div className="layout-guide flex h-16 items-center justify-between">
              <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/30">
                  B
                </span>
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  Bastet
                </span>
              </Link>
              <Menu />
            </div>
          </header>

          <main className="flex-1 py-10">
            <div className="layout-guide">{children}</div>
          </main>

          <footer className="mt-10 border-t border-slate-200/70 bg-white/60">
            <p className="layout-guide py-6 text-center text-sm text-slate-500">
              A plataforma Bastet faz parte de um projeto criado para fins didáticos
              para a disciplina de Back-end Node.js com SQL.
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
