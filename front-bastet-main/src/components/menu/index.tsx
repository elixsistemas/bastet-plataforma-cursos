"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Menu do cabecalho. Le o idUsuario salvo na sessao (localStorage) para
// montar o link "Meus cursos" apontando para o usuario logado. Antes esse
// link era fixo em "/usuario/will", o que gerava 403 no back-end porque
// "will" nunca corresponde ao id do usuario autenticado.
export default function Menu() {
  const [idUsuario, setIdUsuario] = useState<string | null>(null);
  const pathname = usePathname();

  // Reavalia a sessao a cada mudanca de rota (login/logout/cadastro).
  useEffect(() => {
    setIdUsuario(window.localStorage.getItem("idUsuario"));
  }, [pathname]);

  function sair() {
    window.localStorage.removeItem("token");
    window.localStorage.removeItem("idUsuario");
    setIdUsuario(null);
  }

  return (
    <nav className="flex items-center gap-2 text-sm font-medium">
      <Link href="/" className="rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900">
        Cursos
      </Link>

      {idUsuario ? (
        <>
          <Link
            href={`/usuario/${idUsuario}`}
            className="rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Meus cursos
          </Link>
          <button type="button" onClick={sair} className="btn-ghost px-3 py-2">
            Sair
          </button>
        </>
      ) : (
        <>
          <Link
            href="/cadastro"
            className="rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Cadastro
          </Link>
          <Link href="/login" className="btn-primary px-4 py-2">
            Entrar
          </Link>
        </>
      )}
    </nav>
  );
}
