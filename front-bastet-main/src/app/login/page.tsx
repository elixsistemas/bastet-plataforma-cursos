"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Login } from "@/lib/methods";

export default function Page() {
  const router = useRouter();
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMensagem("");
    setCarregando(true);

    const form = new FormData(event.currentTarget);
    const result = await Login({
      email: String(form.get("email")),
      senha: String(form.get("senha")),
    });

    setCarregando(false);

    if (result?.error || result?.mensagem) {
      setMensagem(result?.mensagem || result?.error);
      return;
    }

    router.push(`/usuario/${result.id}`);
  }

  return (
    <div className="mx-auto flex max-w-md flex-col">
      <div className="card p-8">
        <h1 className="page-title">Bem-vindo de volta</h1>
        <p className="mt-1 mb-6 text-sm text-slate-500">Entre para gerenciar suas inscrições.</p>

        {mensagem && (
          <p className="mb-4 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
            {mensagem}
          </p>
        )}

        <form onSubmit={entrar} className="flex flex-col gap-4">
          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input type="email" required name="email" id="email" className="input" placeholder="voce@email.com" />
          </div>
          <div className="field">
            <label htmlFor="senha">Senha</label>
            <input type="password" required name="senha" id="senha" className="input" placeholder="••••••" />
          </div>
          <button type="submit" disabled={carregando} className="btn-primary btn-full mt-2">
            {carregando ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Ainda não tem conta? <Link href="/cadastro" className="font-semibold">Cadastre-se</Link>
        </p>
      </div>
    </div>
  );
}
