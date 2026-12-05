"use client";

import { useSyncExternalStore } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Calendar,
  Wallet,
  PieChart,
  ChevronRight,
  Target,
  ReceiptText,
} from "lucide-react";
import { useFinance } from "@/context/FinanceContext";

const currencyFormatter = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const percentageFormatter = new Intl.NumberFormat("es-MX", {
  style: "percent",
  maximumFractionDigits: 2,
});

const monthFormatter = new Intl.DateTimeFormat("es-MX", {
  month: "long",
  year: "numeric",
});

function formatCurrency(value) {
  return currencyFormatter.format(value);
}

function subscribeToLocalMonth(onChange) {
  const interval = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(interval);
}

function getLocalMonth() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  return `${today.getFullYear()}-${month}`;
}

function getServerMonth() {
  return null;
}

function getExpensesByCategory(transactions) {
  const totals = new Map();

  for (const transaction of transactions) {
    if (transaction.type === "expense") {
      const category = transaction.category || "Sin categoría";
      const categoryTotal = totals.get(category) ?? 0;
      totals.set(category, categoryTotal + Number(transaction.amount));
    }
  }

  return [...totals].sort(([, firstAmount], [, secondAmount]) => secondAmount - firstAmount);
}

function getMonthlyTotals(transactions, month) {
  let income = 0;
  let expenses = 0;

  for (const transaction of transactions) {
    // A date from the form is a local calendar date in YYYY-MM-DD format.
    if (transaction.date?.slice(0, 7) !== month) continue;

    if (transaction.type === "income") {
      income += Number(transaction.amount);
    } else if (transaction.type === "expense") {
      expenses += Number(transaction.amount);
    }
  }

  return { income, expenses };
}

export default function Dashboard({ onNavigate }) {
  const { transactions, goals, summary, isLoaded } = useFinance();
  const currentMonth = useSyncExternalStore(
    subscribeToLocalMonth,
    getLocalMonth,
    getServerMonth
  );

  const expensesByCategory = getExpensesByCategory(transactions);
  const monthlyTotals = getMonthlyTotals(transactions, currentMonth);
  const monthlyScale = Math.max(monthlyTotals.income, monthlyTotals.expenses);
  const monthLabel = currentMonth
    ? monthFormatter.format(new Date(`${currentMonth}-01T00:00:00`))
    : "";
  const monthlyAmounts = [
    { label: "Ingresos del mes", amount: monthlyTotals.income, color: "bg-[#10B981]" },
    { label: "Gastos del mes", amount: monthlyTotals.expenses, color: "bg-[#EF4444]" },
  ];
  const recentTransactions = [...transactions]
    .sort((first, second) => (second.date ?? "").localeCompare(first.date ?? ""))
    .slice(0, 3);
  const activeGoals = goals.filter((goal) => goal.currentAmount < goal.targetAmount);

  return (
    <section className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1E1B4B] sm:text-3xl">
            Resumen Financiero
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Consulta tus cifras acumuladas, la actividad del mes y tus metas de ahorro. Importes en MXN.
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
            Ingresos acumulados menos gastos acumulados
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Ingresos acumulados
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-[#10B981]">
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-[#10B981]">
            {isLoaded ? formatCurrency(summary.totalIncome) : "—"}
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Gastos acumulados
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-[#EF4444]">
              <ArrowDownRight className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-[#EF4444]">
            {isLoaded ? formatCurrency(summary.totalExpenses) : "—"}
          </p>
        </article>
      </div>

      {/* Gráficas y vistas previas */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-6 lg:col-span-5">
          <section
            aria-labelledby="dashboard-expenses-title"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#EF4444]">
                <PieChart className="h-4 w-4" />
              </div>
              <div>
                <h2 id="dashboard-expenses-title" className="text-base font-bold text-[#1E1B4B]">
                  Distribución de gastos por categoría
                </h2>
                <p className="text-xs text-slate-600">Porcentaje del gasto acumulado</p>
              </div>
            </div>

            {!isLoaded && <p className="mt-4 text-sm text-slate-600">Cargando gastos…</p>}
            {isLoaded && expensesByCategory.length === 0 && (
              <p className="mt-4 text-sm text-slate-600">Aún no hay gastos registrados.</p>
            )}
            {isLoaded && expensesByCategory.length > 0 && (
              <ul className="mt-4 space-y-3">
                {expensesByCategory.map(([category, amount]) => {
                  const share = summary.totalExpenses > 0 ? amount / summary.totalExpenses : 0;

                  return (
                    <li key={category}>
                      <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-sm">
                        <span className="min-w-0 font-semibold wrap-anywhere text-[#1E1B4B]">
                          {category}
                        </span>
                        <span className="shrink-0 text-xs tabular-nums text-slate-600">
                          <span className="font-semibold text-[#1E1B4B]">{formatCurrency(amount)}</span>
                          {" · "}
                          {percentageFormatter.format(share)}
                        </span>
                      </div>
                      <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-red-50">
                        <div className="h-full rounded-full bg-[#EF4444]" style={{ width: `${share * 100}%` }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section
            aria-labelledby="dashboard-month-title"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-[#1E1B4B]">
                <Calendar className="h-4 w-4" />
              </div>
              <div>
                <h2 id="dashboard-month-title" className="text-base font-bold text-[#1E1B4B]">
                  Comparativa mensual
                </h2>
                {monthLabel && (
                  <time dateTime={currentMonth} className="text-xs text-slate-600">
                    {monthLabel}
                  </time>
                )}
              </div>
            </div>

            {isLoaded && currentMonth ? (
              <>
                <ul className="mt-4 space-y-3">
                  {monthlyAmounts.map(({ label, amount, color }) => {
                    const width = monthlyScale > 0 ? (amount / monthlyScale) * 100 : 0;

                    return (
                      <li key={label}>
                        <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-sm">
                          <span className="font-medium text-slate-600">{label}</span>
                          <span className="font-semibold tabular-nums text-[#1E1B4B]">
                            {formatCurrency(amount)}
                          </span>
                        </div>
                        <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <div className={`h-full rounded-full ${color}`} style={{ width: `${width}%` }} />
                        </div>
                      </li>
                    );
                  })}
                </ul>
                {monthlyScale === 0 && (
                  <p className="mt-4 text-sm text-slate-600">Aún no hay movimientos en este mes.</p>
                )}
              </>
            ) : (
              <p className="mt-4 text-sm text-slate-600">Cargando comparativa…</p>
            )}
          </section>
        </div>

        {/* Vista Previa de Movimientos y Metas */}
        <div className="min-w-0 space-y-6 lg:col-span-7">
          {/* Movimientos Recientes */}
          <section
            aria-labelledby="dashboard-recent-title"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ReceiptText className="h-4 w-4 text-[#1E1B4B]" />
                <h2 id="dashboard-recent-title" className="text-base font-bold text-[#1E1B4B]">
                  Últimos Movimientos
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("history")}
                className="shrink-0 text-xs font-semibold text-[#1E1B4B] hover:text-[#10B981] cursor-pointer"
              >
                Ver todos →
              </button>
            </div>

            {!isLoaded && <p className="mt-4 text-sm text-slate-600">Cargando movimientos…</p>}
            {isLoaded && recentTransactions.length === 0 && (
              <p className="mt-4 text-sm text-slate-600">Aún no hay movimientos registrados.</p>
            )}
            {isLoaded && recentTransactions.length > 0 && (
              <ul className="mt-4 divide-y divide-slate-100">
                {recentTransactions.map((tx) => {
                  const isIncome = tx.type === "income";
                  return (
                    <li
                      key={tx.id}
                      className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0 wrap-anywhere">
                        <p className="text-sm font-semibold text-[#1E1B4B]">
                          {tx.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {tx.category} · <time dateTime={tx.date}>{tx.date}</time>
                        </p>
                      </div>
                      <span
                        className={`shrink-0 text-sm font-bold tabular-nums ${
                          isIncome ? "text-[#10B981]" : "text-[#EF4444]"
                        }`}
                      >
                        {isIncome ? "+" : "-"}
                        {formatCurrency(tx.amount)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* Resumen de Metas */}
          <section
            aria-labelledby="dashboard-goals-title"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-[#10B981]" />
                <h2 id="dashboard-goals-title" className="text-base font-bold text-[#1E1B4B]">
                  Metas de Ahorro Activas
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("goals")}
                className="shrink-0 text-xs font-semibold text-[#1E1B4B] hover:text-[#10B981] cursor-pointer"
              >
                Gestionar →
              </button>
            </div>

            {!isLoaded && <p className="mt-4 text-sm text-slate-600">Cargando metas…</p>}
            {isLoaded && activeGoals.length === 0 && (
              <p className="mt-4 text-sm text-slate-600">No hay metas de ahorro activas.</p>
            )}
            {isLoaded && activeGoals.length > 0 && (
              <ul className="mt-4 space-y-3">
                {activeGoals.map((goal) => {
                  const percentage = (goal.currentAmount / goal.targetAmount) * 100;
                  const progress = Math.max(0, Math.min(99, Math.floor(percentage)));
                  return (
                    <li key={goal.id} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="min-w-0 font-semibold wrap-anywhere text-[#1E1B4B]">
                          {goal.title}
                        </span>
                        <span className="shrink-0 text-xs font-semibold text-[#10B981]">
                          {progress}%
                        </span>
                      </div>
                      <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[#10B981] transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </section>
  );
}
