"use client";

import { RotateCcw, ShieldCheck } from "lucide-react";
import { useFinance } from "@/context/FinanceContext";

export default function Footer() {
  const { resetDemoData } = useFinance();

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#1E1B4B]">FinanzaFlow</span>
          <span>•</span>
          <span>Control financiero para estudiantes universitarios</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
            Guardado local activo
          </span>

          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-medium text-[#1E1B4B] transition-colors hover:bg-slate-100 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Restaurar ejemplo</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
