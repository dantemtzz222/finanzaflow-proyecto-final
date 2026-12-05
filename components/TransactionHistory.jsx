"use client";

import { useMemo, useState } from "react";
import {
  ReceiptText,
  ArrowUpRight,
  ArrowDownRight,
  Search,
  SlidersHorizontal,
  Trash2,
  X,
  AlertTriangle,
  Inbox,
  SearchX,
} from "lucide-react";
import { useFinance } from "@/context/FinanceContext";

// Mismas categorías que usa el formulario de registro (TransactionForm)
const CATEGORIES_BY_TYPE = {
  income: ["Ingresos", "Otros"],
  expense: ["Alimentación", "Transporte", "Educación", "Antojos", "Otros"],
};

const TYPE_FILTERS = [
  { id: "all", label: "Todos" },
  { id: "income", label: "Ingresos" },
  { id: "expense", label: "Gastos" },
];

function formatCurrency(value) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

// "2026-12-03" -> "03 dic 2026" (se arma en hora local para evitar desfases)
function formatDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? "")) return value ?? "";
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// Minúsculas y sin acentos: "Educación" -> "educacion"
function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

export default function TransactionHistory({ onNavigate }) {
  const { transactions, isLoaded, deleteTransaction } = useFinance();

  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  // Categorías disponibles: las del formulario + las que existan en los datos
  const categoryOptions = useMemo(() => {
    const fromForm =
      typeFilter === "all"
        ? [...CATEGORIES_BY_TYPE.income, ...CATEGORIES_BY_TYPE.expense]
        : CATEGORIES_BY_TYPE[typeFilter];
    const fromData = transactions
      .filter((tx) => typeFilter === "all" || tx.type === typeFilter)
      .map((tx) => tx.category);
    return [...new Set([...fromForm, ...fromData].filter(Boolean))];
  }, [transactions, typeFilter]);

  // Se filtra y ordena una copia; el arreglo del contexto no se modifica
  const visibleTransactions = useMemo(() => {
    const search = normalizeText(query);

    return transactions
      .filter((tx) => typeFilter === "all" || tx.type === typeFilter)
      .filter(
        (tx) => categoryFilter === "all" || tx.category === categoryFilter
      )
      .filter((tx) => {
        if (!search) return true;
        return [tx.title, tx.note, tx.category].some((field) =>
          normalizeText(field).includes(search)
        );
      })
      .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  }, [transactions, query, typeFilter, categoryFilter]);

  const hasActiveFilters =
    query.trim() !== "" || typeFilter !== "all" || categoryFilter !== "all";

  const handleTypeChange = (nextType) => {
    setTypeFilter(nextType);
    // Si la categoría elegida no aplica al nuevo tipo, se reinicia
    if (
      nextType !== "all" &&
      categoryFilter !== "all" &&
      !transactions.some(
        (tx) => tx.type === nextType && tx.category === categoryFilter
      ) &&
      !CATEGORIES_BY_TYPE[nextType].includes(categoryFilter)
    ) {
      setCategoryFilter("all");
    }
  };

  const clearFilters = () => {
    setQuery("");
    setTypeFilter("all");
    setCategoryFilter("all");
  };

  const confirmDelete = (id) => {
    deleteTransaction(id);
    setPendingDeleteId(null);
  };

  const totalCount = isLoaded ? transactions.length : 0;
  const shownCount = isLoaded ? visibleTransactions.length : 0;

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
            Consulta, busca, filtra y elimina tus ingresos y gastos registrados.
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

      {/* Buscador y filtros */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#1E1B4B]" />
          <span>Buscar y filtrar</span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-12">
          {/* Buscador */}
          <div className="relative lg:col-span-5">
            <label htmlFor="history-search" className="sr-only">
              Buscar por concepto, nota o categoría
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="history-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por concepto, nota o categoría"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-[#1E1B4B] placeholder:text-slate-400 shadow-2xs transition-colors focus:border-[#1E1B4B] focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Filtro por tipo */}
          <div
            role="group"
            aria-label="Filtrar por tipo"
            className="grid grid-cols-3 gap-1 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-1 lg:col-span-4"
          >
            {TYPE_FILTERS.map((option) => {
              const isActive = typeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleTypeChange(option.id)}
                  aria-pressed={isActive}
                  className={`rounded-lg px-2 py-2 text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#1E1B4B] text-white shadow-xs"
                      : "text-slate-600 hover:bg-white hover:text-[#1E1B4B]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {/* Filtro por categoría */}
          <div className="lg:col-span-3">
            <label htmlFor="history-category" className="sr-only">
              Filtrar por categoría
            </label>
            <select
              id="history-category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#1E1B4B] shadow-2xs transition-colors focus:border-[#1E1B4B] focus:outline-none focus:ring-2 focus:ring-indigo-100"
            >
              <option value="all">Todas las categorías</option>
              {categoryOptions.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <p
            aria-live="polite"
            className="text-xs font-medium text-slate-500"
          >
            {hasActiveFilters ? (
              <>
                <span className="font-bold text-[#1E1B4B]">{shownCount}</span>{" "}
                de {totalCount}{" "}
                {totalCount === 1 ? "movimiento encontrado" : "movimientos encontrados"}
              </>
            ) : (
              <>
                <span className="font-bold text-[#1E1B4B]">{totalCount}</span>{" "}
                {totalCount === 1 ? "movimiento en total" : "movimientos en total"}
              </>
            )}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#1E1B4B] transition-colors hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-3 w-3" />
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {/* Lista de movimientos */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-slate-100 px-5 py-4">
          <h2 className="text-base font-bold text-[#1E1B4B]">
            Movimientos registrados ({totalCount})
          </h2>
          <span className="whitespace-nowrap text-xs font-medium text-slate-500">
            Más recientes primero
          </span>
        </div>

        {isLoaded && totalCount === 0 ? (
          /* Sin movimientos */
          <div className="flex flex-col items-center px-5 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-[#1E1B4B]">
              <Inbox className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-base font-bold text-[#1E1B4B]">
              Aún no tienes movimientos
            </h3>
            <p className="mt-1 max-w-sm text-sm text-slate-600">
              Registra tu primer ingreso o gasto para comenzar a llevar el
              control de tus finanzas.
            </p>
            <button
              type="button"
              onClick={() => onNavigate("register")}
              className="mt-4 inline-flex items-center justify-center rounded-xl bg-[#10B981] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-600 cursor-pointer"
            >
              Registrar movimiento
            </button>
          </div>
        ) : isLoaded && shownCount === 0 ? (
          /* Filtros sin coincidencias */
          <div className="flex flex-col items-center px-5 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
              <SearchX className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-base font-bold text-[#1E1B4B]">
              No se encontraron movimientos
            </h3>
            <p className="mt-1 max-w-sm text-sm text-slate-600">
              Ningún movimiento coincide con la búsqueda o los filtros
              seleccionados.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#1E1B4B] shadow-xs transition-colors hover:bg-slate-50 cursor-pointer"
            >
              <X className="h-4 w-4" />
              Limpiar filtros
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {visibleTransactions.map((tx) => {
              const isIncome = tx.type === "income";
              const isPendingDelete = pendingDeleteId === tx.id;

              return (
                <li
                  key={tx.id}
                  className={`px-5 py-4 transition-colors ${
                    isPendingDelete ? "bg-red-50/60" : "hover:bg-[#F8FAFC]"
                  }`}
                >
                  <article className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-start gap-3.5">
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

                      <div className="min-w-0">
                        <h3 className="break-words text-sm font-bold text-[#1E1B4B]">
                          {tx.title}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span
                            className={`rounded-md px-2 py-0.5 font-semibold ${
                              isIncome
                                ? "bg-emerald-50 text-[#10B981]"
                                : "bg-red-50 text-[#EF4444]"
                            }`}
                          >
                            {isIncome ? "Ingreso" : "Gasto"}
                          </span>
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                            {tx.category}
                          </span>
                          <span>{formatDate(tx.date)}</span>
                        </div>
                        {tx.note && (
                          <p className="mt-1 break-words text-xs text-slate-400">
                            {tx.note}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 pl-13 sm:justify-end sm:pl-0">
                      <p
                        className={`text-base font-bold whitespace-nowrap ${
                          isIncome ? "text-[#10B981]" : "text-[#EF4444]"
                        }`}
                      >
                        {isIncome ? "+" : "-"}
                        {formatCurrency(tx.amount)}
                      </p>
                      {!isPendingDelete && (
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(tx.id)}
                          aria-label={`Eliminar ${tx.title}`}
                          title="Eliminar movimiento"
                          className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-[#EF4444] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </article>

                  {/* Confirmación antes de eliminar */}
                  {isPendingDelete && (
                    <div
                      role="alertdialog"
                      aria-label="Confirmar eliminación"
                      className="mt-3 flex flex-col gap-3 rounded-xl border border-red-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <p className="flex items-start gap-2 text-xs font-medium text-[#1E1B4B]">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" />
                        <span>
                          ¿Eliminar «{tx.title}»? Esta acción no se puede
                          deshacer.
                        </span>
                      </p>
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(null)}
                          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 cursor-pointer"
                        >
                          Cancelar
                        </button>
                        <button
                          type="button"
                          onClick={() => confirmDelete(tx.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#EF4444] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-600 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Eliminar
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
