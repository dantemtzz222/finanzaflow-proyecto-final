"use client";

import {
  ReceiptText,
  ArrowUpRight,
  ArrowDownRight,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { useFinance } from "@/context/FinanceContext";

function formatCurrency(value) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 2,
  }).format(value);
}

export default function TransactionHistory({ onNavigate }) {
  const { transactions, isLoaded } = useFinance();

  return (
    <section className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#1E1B4B]">
            <ReceiptText className="h-3.5 w-3.5 text-[#10B981]" />
            Vista: Historial (Movimientos)
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#1E1B4B] sm:text-3xl">
            Historial de Movimientos
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Visualización de tus movimientos iniciales cargados desde{" "}
            <span className="font-semibold text-[#1E1B4B]">localStorage</span>.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("register")}
          className="inline-flex items-center justify-center rounded-xl bg-[#1E1B4B] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-950 cursor-pointer"
        >
          + Registrar movimiento
        </button>
      </div>

      {/* Marcador de Barra de Búsqueda y Filtros (Etapa 2) */}
      <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white/80 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Search className="h-4 w-4 text-[#1E1B4B]" />
            <span>Barra de búsqueda y filtros por categoría / tipo</span>
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-slate-400" />
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
              Marcador Etapa 2
            </span>
          </div>
        </div>
      </div>

      {/* Lista de Movimientos Iniciales */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="text-base font-bold text-[#1E1B4B]">
            Movimientos registrados ({isLoaded ? transactions.length : 0})
          </h2>
          <span className="text-xs font-medium text-slate-500">
            Datos iniciales activos
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {transactions.map((tx) => {
            const isIncome = tx.type === "income";

            return (
              <article
                key={tx.id}
                className="flex flex-col gap-2 px-5 py-4 transition-colors hover:bg-[#F8FAFC] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isIncome
                        ? "bg-emerald-50 text-[#10B981]"
                        : "bg-red-50 text-[#EF4444]"
                    }`}
                  >
                    {isIncome ? (
                      <ArrowUpRight className="h-5 w-5" />
                    ) : (
                      <ArrowDownRight className="h-5 w-5" />
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#1E1B4B]">
                      {tx.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                        {tx.category}
                      </span>
                      <span>•</span>
                      <span>{tx.date}</span>
                      {tx.note && (
                        <>
                          <span className="hidden sm:inline">•</span>
                          <span className="hidden sm:inline text-slate-400">
                            {tx.note}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pl-13 sm:justify-end sm:pl-0">
                  <span className="text-xs font-medium text-slate-400 sm:hidden">
                    {isIncome ? "Ingreso" : "Gasto"}
                  </span>
                  <p
                    className={`text-base font-bold ${
                      isIncome ? "text-[#10B981]" : "text-[#EF4444]"
                    }`}
                  >
                    {isIncome ? "+" : "-"}
                    {formatCurrency(tx.amount)}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
