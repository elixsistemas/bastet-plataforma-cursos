"use client";

import type { Curso as CursoType } from "@/lib/mockup";
import { useState } from "react";

type CursoViewProps = {
  data: CursoType;
  onInscrever?: (idCurso: string) => void | Promise<void>;
  onCancelar?: (idCurso: string) => void | Promise<void>;
};

export default function CursoView({ data, onInscrever, onCancelar }: CursoViewProps) {
  const [carregando, setCarregando] = useState(false);

  async function executar(acao?: (id: string) => void | Promise<void>) {
    if (!acao) return;
    setCarregando(true);
    try {
      await acao(data.id);
    } finally {
      setCarregando(false);
    }
  }

  const dataInicio = data.inicio.toLocaleDateString("pt-BR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="card group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10">
      <figure className="relative aspect-video overflow-hidden">
        <img
          src={data.capa}
          alt={data.nome}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        {data.inscrito && !data.inscricao_cancelada && (
          <span className="absolute left-3 top-3 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white shadow-lg">
            ✓ Inscrito
          </span>
        )}
        {data.inscricao_cancelada && (
          <span className="absolute left-3 top-3 rounded-full bg-rose-500 px-3 py-1 text-xs font-semibold text-white shadow-lg">
            Cancelado
          </span>
        )}
      </figure>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-bold leading-snug text-slate-900 line-clamp-2">{data.nome}</h3>
        <p className="flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">{data.descricao}</p>

        <div className="flex flex-wrap gap-2 pt-1">
          <span className="badge-indigo">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-3.13a4 4 0 10-4 0M17 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {data.inscricoes} inscritos
          </span>
          <span className="badge">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {dataInicio}
          </span>
        </div>
      </div>

      <div className="p-5 pt-0">
        {data.inscrito ? (
          data.inscricao_cancelada ? (
            <p className="rounded-xl bg-rose-50 py-3 text-center text-sm font-medium text-rose-600">
              Inscrição cancelada
            </p>
          ) : (
            <button
              onClick={() => executar(onCancelar)}
              disabled={carregando}
              className="btn-danger btn-full"
            >
              {carregando ? "Cancelando..." : "Cancelar inscrição"}
            </button>
          )
        ) : (
          <button
            onClick={() => executar(onInscrever)}
            disabled={carregando}
            className="btn-primary btn-full"
          >
            {carregando ? "Inscrevendo..." : "Fazer inscrição"}
          </button>
        )}
      </div>
    </article>
  );
}
