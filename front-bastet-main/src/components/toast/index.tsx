"use client";

import { useEffect } from "react";

export type ToastTipo = "sucesso" | "erro";

export type ToastEstado = {
  texto: string;
  tipo: ToastTipo;
} | null;

type ToastProps = {
  toast: ToastEstado;
  onClose: () => void;
};

// Notificacao flutuante (canto inferior direito) que some sozinha apos 3.5s.
export default function Toast({ toast, onClose }: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const sucesso = toast.tipo === "sucesso";

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-up">
      <div
        className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white shadow-2xl ${
          sucesso ? "bg-emerald-600" : "bg-rose-600"
        }`}
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
          {sucesso ? "✓" : "!"}
        </span>
        <span>{toast.texto}</span>
        <button onClick={onClose} className="ml-2 text-white/80 hover:text-white">
          ✕
        </button>
      </div>
    </div>
  );
}
