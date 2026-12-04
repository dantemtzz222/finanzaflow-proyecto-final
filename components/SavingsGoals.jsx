"use client";

import { Target, PiggyBank, Calendar, Sparkles } from "lucide-react";
import { useFinance } from "@/context/FinanceContext";

function formatCurrency(value) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function SavingsGoals() {
  const { goals, summary, isLoaded } = useFinance();

  return (
    <section className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#10B981]">
            <Target className="h-3.5 w-3.5" />
            Vista: Metas (Metas de ahorro)
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#1E1B4B] sm:text-3xl">
            Metas de Ahorro
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Visualiza el avance de tus objetivos universitarios sincronizados con{" "}
            <span className="font-semibold text-[#1E1B4B]">FinanceContext</span>.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-[#10B981]">
            <PiggyBank className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Total ahorrado
            </p>
            <p className="text-base font-bold text-[#10B981]">
              {isLoaded ? formatCurrency(summary.totalSaved) : "—"}
            </p>
          </div>
        </div>
      </div>

      {/* Tarjetas de Metas Iniciales */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {goals.map((goal) => {
          const progress = Math.min(
            100,
            Math.round((goal.currentAmount / goal.targetAmount) * 100)
          );
          const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);

          return (
            <article
              key={goal.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#1E1B4B]">
                      {goal.category}
                    </span>
                    <h2 className="mt-2 text-lg font-bold text-[#1E1B4B]">
                      {goal.title}
                    </h2>
                  </div>
                  <span className="rounded-xl bg-emerald-50 px-2.5 py-1 text-sm font-bold text-[#10B981]">
                    {progress}%
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-bold text-[#10B981]">
                      {formatCurrency(goal.currentAmount)}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      Meta: {formatCurrency(goal.targetAmount)}
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#10B981] transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  Fecha límite: {goal.deadline}
                </span>
                <span className="font-medium text-[#1E1B4B]">
                  Faltan {formatCurrency(remaining)}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {/* Marcador Visual Limpio para Crear / Abonar Metas */}
      <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white/80 p-6 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-[#1E1B4B]">
          <Sparkles className="h-5 w-5 text-[#10B981]" />
        </div>
        <h3 className="mt-3 text-base font-bold text-[#1E1B4B]">
          Crear nueva meta y realizar abonos
        </h3>
        <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
          Marcador limpio en <code className="font-mono text-[#1E1B4B]">SavingsGoals.jsx</code> listo para conectar los controles interactivos de <code className="font-mono text-[#1E1B4B]">addGoal</code> y <code className="font-mono text-[#1E1B4B]">contributeToGoal</code>.
        </p>
      </div>
    </section>
  );
}
