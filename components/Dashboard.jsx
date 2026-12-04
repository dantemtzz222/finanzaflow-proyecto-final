"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  Wallet,
  PieChart,
  ChevronRight,
  Sparkles,
  Target,
  ReceiptText,
} from "lucide-react";
import { useFinance } from "@/context/FinanceContext";

function formatCurrency(value) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 2,
  }).format(value);
}

export default function Dashboard({ onNavigate }) {
  const { transactions, goals, summary, isLoaded } = useFinance();

  const recentTransactions = transactions.slice(0, 3);

  return (
    <section className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#1E1B4B]">
            <Sparkles className="h-3.5 w-3.5 text-[#10B981]" />
            Vista: Dashboard (Resumen)
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#1E1B4B] sm:text-3xl">
            Resumen Financiero
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Panorama general de tu mes universitario, movimientos recientes y metas activas.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("register")}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-600 cursor-pointer"
        >
          <span>Nuevo movimiento</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Tarjetas KPI Principales */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Balance Disponible
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-[#1E1B4B]">
              <Wallet className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-[#1E1B4B]">
            {isLoaded ? formatCurrency(summary.balance) : "—"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Ingresos menos gastos del periodo
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Ingresos
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-[#10B981]">
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-[#10B981]">
            {isLoaded ? formatCurrency(summary.totalIncome) : "—"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Beca, mesada y entradas registradas
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Gastos
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-[#EF4444]">
              <ArrowDownRight className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-[#EF4444]">
            {isLoaded ? formatCurrency(summary.totalExpenses) : "—"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Comida, transporte, material y café
          </p>
        </article>
      </div>

      {/* Grid Modular de Vistas Previas + Marcadores */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Marcador Visual: Gráfica y Análisis */}
        <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white/70 p-6 lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E1B4B] text-white">
                  <PieChart className="h-4 w-4 text-[#10B981]" />
                </div>
                <h2 className="text-base font-bold text-[#1E1B4B]">
                  Distribución por Categoría
                </h2>
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                Marcador Etapa 2
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Espacio reservado para gráficas interactivas de gastos universitarios y comparativa mensual.
            </p>
          </div>

          <div className="mt-6 flex h-36 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-center">
            <p className="text-xs font-medium text-slate-500">
              Visualización de categorías lista para integrarse con{" "}
              <span className="font-semibold text-[#1E1B4B]">FinanceContext</span>
            </p>
          </div>
        </div>

        {/* Vista Previa de Movimientos y Metas */}
        <div className="space-y-6 lg:col-span-7">
          {/* Movimientos Recientes */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ReceiptText className="h-4 w-4 text-[#1E1B4B]" />
                <h2 className="text-base font-bold text-[#1E1B4B]">
                  Últimos Movimientos
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("history")}
                className="text-xs font-semibold text-[#1E1B4B] hover:text-[#10B981] cursor-pointer"
              >
                Ver todos →
              </button>
            </div>

            <div className="mt-4 divide-y divide-slate-100">
              {recentTransactions.map((tx) => {
                const isIncome = tx.type === "income";
                return (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#1E1B4B]">
                        {tx.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {tx.category} · {tx.date}
                      </p>
                    </div>
                    <span
                      className={`text-sm font-bold ${
                        isIncome ? "text-[#10B981]" : "text-[#EF4444]"
                      }`}
                    >
                      {isIncome ? "+" : "-"}
                      {formatCurrency(tx.amount)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Resumen de Metas */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-[#10B981]" />
                <h2 className="text-base font-bold text-[#1E1B4B]">
                  Metas de Ahorro Activas
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("goals")}
                className="text-xs font-semibold text-[#1E1B4B] hover:text-[#10B981] cursor-pointer"
              >
                Gestionar →
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {goals.map((goal) => {
                const progress = Math.min(
                  100,
                  Math.round((goal.currentAmount / goal.targetAmount) * 100)
                );
                return (
                  <div key={goal.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-[#1E1B4B]">
                        {goal.title}
                      </span>
                      <span className="text-xs font-semibold text-[#10B981]">
                        {progress}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-[#10B981] transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
