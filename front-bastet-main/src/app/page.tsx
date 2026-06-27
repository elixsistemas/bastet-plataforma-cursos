"use client";

import Curso from "@/components/curso";
import Toast, { ToastEstado } from "@/components/toast";
import { Cancelar, Inscricao, ListarCursos } from "@/lib/methods";
import type { Curso as CursoType } from "@/lib/mockup";
import { useEffect, useState } from "react";

export default function Page() {
  const [cursos, setCursos] = useState<CursoType[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [filtro, setFiltro] = useState("");
  const [busca, setBusca] = useState("");
  const [toast, setToast] = useState<ToastEstado>(null);

  async function carregarCursos(filtroAtual = "") {
    setCarregando(true);
    const result = await ListarCursos({ filtro: filtroAtual });
    setCursos(Array.isArray(result) ? result : []);
    setCarregando(false);
  }

  async function inscrever(idCurso: string) {
    const result = await Inscricao({ idCurso });
    if (result?.error || result?.mensagem) {
      setToast({ texto: result?.mensagem || result?.error, tipo: "erro" });
    } else {
      setToast({ texto: "Inscrição realizada com sucesso!", tipo: "sucesso" });
    }
    await carregarCursos(busca);
  }

  async function cancelar(idCurso: string) {
    const result = await Cancelar({ idCurso });
    if (result?.error || result?.mensagem) {
      setToast({ texto: result?.mensagem || result?.error, tipo: "erro" });
    } else {
      setToast({ texto: "Inscrição cancelada.", tipo: "sucesso" });
    }
    await carregarCursos(busca);
  }

  function buscar(event: React.FormEvent) {
    event.preventDefault();
    setBusca(filtro);
    carregarCursos(filtro);
  }

  useEffect(() => {
    carregarCursos();
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="mb-10 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-8 py-12 text-white shadow-xl md:px-12 md:py-16">
        <p className="mb-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          Plataforma de cursos
        </p>
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Aprenda algo novo e dê o próximo passo na sua carreira.
        </h1>
        <p className="mt-4 max-w-xl text-lg text-white/80">
          Explore os cursos disponíveis e inscreva-se em poucos cliques.
        </p>

        <form onSubmit={buscar} className="mt-8 flex max-w-md gap-2">
          <input
            type="text"
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            placeholder="Buscar curso..."
            className="h-12 flex-1 rounded-xl border-0 px-4 text-slate-900 outline-none ring-2 ring-transparent focus:ring-white/60"
          />
          <button type="submit" className="h-12 rounded-xl bg-white px-6 font-semibold text-indigo-700 transition hover:bg-indigo-50">
            Buscar
          </button>
        </form>
      </section>

      {/* Titulo da listagem */}
      <div className="mb-6 flex items-end justify-between">
        <h2 className="page-title">
          {busca ? `Resultados para "${busca}"` : "Cursos disponíveis"}
        </h2>
        {!carregando && (
          <span className="text-sm text-slate-500">{cursos.length} curso(s)</span>
        )}
      </div>

      {/* Estados */}
      {carregando ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card h-80 animate-pulse">
              <div className="aspect-video rounded-t-2xl bg-slate-200" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-3/4 rounded bg-slate-200" />
                <div className="h-3 w-full rounded bg-slate-100" />
                <div className="h-3 w-2/3 rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      ) : cursos.length === 0 ? (
        <div className="card flex flex-col items-center gap-3 py-20 text-center">
          <span className="text-5xl">🔍</span>
          <p className="text-lg font-semibold text-slate-700">Nenhum curso encontrado</p>
          <p className="text-sm text-slate-500">
            {busca ? "Tente buscar por outro termo." : "Novos cursos aparecerão aqui em breve."}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {cursos.map((curso, i) => (
            <div key={curso.id} className="animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
              <Curso data={curso} onInscrever={inscrever} onCancelar={cancelar} />
            </div>
          ))}
        </div>
      )}

      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
