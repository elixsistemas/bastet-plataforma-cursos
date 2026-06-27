"use client";

import Curso from "@/components/curso";
import Toast, { ToastEstado } from "@/components/toast";
import { Cancelar, MeusCursos } from "@/lib/methods";
import type { Curso as CursoType } from "@/lib/mockup";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Page({ params }: { params: { idUsuario: string } }) {
  const [cursos, setCursos] = useState<CursoType[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [toast, setToast] = useState<ToastEstado>(null);

  async function carregarCursos() {
    setCarregando(true);
    const result = await MeusCursos({ idUsuario: params.idUsuario });

    if (result?.error) {
      setErro(result.error);
      setCursos([]);
    } else {
      setErro("");
      setCursos(Array.isArray(result) ? result : []);
    }
    setCarregando(false);
  }

  async function cancelar(idCurso: string) {
    const result = await Cancelar({ idCurso });
    if (result?.error || result?.mensagem) {
      setToast({ texto: result?.mensagem || result?.error, tipo: "erro" });
    } else {
      setToast({ texto: "Inscrição cancelada.", tipo: "sucesso" });
    }
    await carregarCursos();
  }

  useEffect(() => {
    carregarCursos();
  }, [params.idUsuario]);

  const ativos = cursos.filter((c) => c.inscrito && !c.inscricao_cancelada).length;

  return (
    <>
      <div className="mb-8">
        <h1 className="page-title">Meus cursos</h1>
        <p className="mt-1 text-slate-500">Acompanhe e gerencie suas inscrições.</p>
      </div>

      {!carregando && !erro && cursos.length > 0 && (
        <div className="mb-8 grid max-w-md grid-cols-2 gap-4">
          <div className="card p-5">
            <p className="text-3xl font-extrabold text-indigo-600">{ativos}</p>
            <p className="text-sm text-slate-500">Inscrições ativas</p>
          </div>
          <div className="card p-5">
            <p className="text-3xl font-extrabold text-slate-700">{cursos.length}</p>
            <p className="text-sm text-slate-500">Total no histórico</p>
          </div>
        </div>
      )}

      {carregando ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="card h-80 animate-pulse">
              <div className="aspect-video rounded-t-2xl bg-slate-200" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-3/4 rounded bg-slate-200" />
                <div className="h-3 w-full rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      ) : erro ? (
        <div className="card flex flex-col items-center gap-3 py-20 text-center">
          <span className="text-5xl">🔒</span>
          <p className="text-lg font-semibold text-slate-700">{erro}</p>
          <p className="text-sm text-slate-500">Faça login para ver seus cursos.</p>
          <Link href="/login" className="btn-primary mt-2">Fazer login</Link>
        </div>
      ) : cursos.length === 0 ? (
        <div className="card flex flex-col items-center gap-3 py-20 text-center">
          <span className="text-5xl">📚</span>
          <p className="text-lg font-semibold text-slate-700">Você ainda não tem inscrições</p>
          <p className="text-sm text-slate-500">Explore o catálogo e inscreva-se em um curso.</p>
          <Link href="/" className="btn-primary mt-2">Ver cursos</Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {cursos.map((curso, i) => (
            <div key={curso.id} className="animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
              <Curso data={curso} onCancelar={cancelar} />
            </div>
          ))}
        </div>
      )}

      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
