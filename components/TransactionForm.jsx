"use client";

import {
  PlusCircle,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Tag,
  FileText,
  Layers,
} from "lucide-react";

const PLANNED_CATEGORIES = [
  "Beca / Mesada",
  "Comida CUCEI",
  "Transporte",
  "Material escolar",
  "Café / Antojos",
];

export default function TransactionForm({ onNavigate }) {
  return (
    <section className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#10B981]">
            <PlusCircle className="h-3.5 w-3.5" />
            Vista: Registrar (Nuevo movimiento)
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#1E1B4B] sm:text-3xl">
            Registrar Movimiento
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Módulo dedicado para capturar ingresos y gastos directamente en{" "}
            <span className="font-semibold text-[#1E1B4B]">FinanceContext</span>.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("history")}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#1E1B4B] shadow-xs transition-colors hover:bg-slate-50 cursor-pointer"
        >
          Ver historial
        </button>
      </div>

      {/* Marcador Visual Limpio para el Formulario */}
      <div className="mx-auto max-w-2xl rounded-2xl border-2 border-dashed border-slate-300 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-[#1E1B4B]">
              Estructura del Formulario
            </h2>
            <p className="text-xs text-slate-500">
              Componente <code className="font-mono text-[#1E1B4B]">TransactionForm.jsx</code> listo para desarrollo
            </p>
          </div>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#1E1B4B]">
            Marcador Etapa 2
          </span>
        </div>

        {/* Selector visual de Tipo */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm font-semibold text-[#10B981]">
            <ArrowUpRight className="h-4 w-4" />
            <span>Ingreso</span>
          </div>
          <div className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50/70 px-4 py-3 text-sm font-semibold text-[#EF4444]">
            <ArrowDownRight className="h-4 w-4" />
            <span>Gasto</span>
          </div>
        </div>

        {/* Campos Planeados */}
        <div className="mt-5 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <FileText className="h-3.5 w-3.5 text-[#1E1B4B]" />
              <span>Concepto y Monto (MXN)</span>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              Campos validados para descripción breve y cantidad numérica.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <Tag className="h-3.5 w-3.5 text-[#1E1B4B]" />
                <span>Categoría</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PLANNED_CATEGORIES.map((category) => (
                  <span
                    key={category}
                    className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <Calendar className="h-3.5 w-3.5 text-[#1E1B4B]" />
                <span>Fecha y Nota</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Selector de fecha automático y notas opcionales para cada registro.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-600 border border-slate-200/80">
          <Layers className="h-4 w-4 shrink-0 text-[#1E1B4B]" />
          <span>
            Conectado al método <code className="font-mono font-semibold">addTransaction</code> del contexto global con guardado automático en <code className="font-mono font-semibold">localStorage</code>.
          </span>
        </div>
      </div>
    </section>
  );
}
