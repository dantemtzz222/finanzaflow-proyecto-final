"use client";

import { useEffect, useRef, useState } from "react";
import {
  PlusCircle,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Tag,
  FileText,
  CircleDollarSign,
  StickyNote,
  CheckCircle2,
  AlertCircle,
  ReceiptText,
  X,
} from "lucide-react";
import { useFinance } from "@/context/FinanceContext";

// Categorías alineadas con los datos existentes en FinanceContext
const CATEGORIES_BY_TYPE = {
  income: ["Ingresos", "Otros"],
  expense: ["Alimentación", "Transporte", "Educación", "Antojos", "Otros"],
};

const MAX_TITLE_LENGTH = 60;
const MAX_NOTE_LENGTH = 140;
const MAX_AMOUNT = 1000000;
const SUBMIT_LOCK_MS = 800;

// Fecha local de hoy en formato AAAA-MM-DD (sin desfase por zona horaria)
function getTodayLocal() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isValidDateString(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function formatCurrency(value) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 2,
  }).format(value);
}

function createEmptyForm(type = "expense") {
  return {
    type,
    title: "",
    amount: "",
    category: "",
    date: getTodayLocal(),
    note: "",
  };
}

function validateForm(form) {
  const errors = {};

  const title = form.title.trim();
  if (!title) {
    errors.title = "Escribe el concepto del movimiento.";
  } else if (title.length > MAX_TITLE_LENGTH) {
    errors.title = `El concepto no puede superar ${MAX_TITLE_LENGTH} caracteres.`;
  }

  const rawAmount = String(form.amount).trim();
  const amount = Number(rawAmount);
  if (rawAmount === "") {
    errors.amount = "Ingresa el monto del movimiento.";
  } else if (!Number.isFinite(amount)) {
    errors.amount = "El monto debe ser un número válido.";
  } else if (amount <= 0) {
    errors.amount = "El monto debe ser mayor a $0.";
  } else if (amount > MAX_AMOUNT) {
    errors.amount = `El monto no puede superar ${formatCurrency(MAX_AMOUNT)}.`;
  } else if (!/^\d+(\.\d{1,2})?$/.test(rawAmount)) {
    errors.amount = "Escribe el monto solo con números y máximo dos decimales.";
  }

  const allowedCategories = CATEGORIES_BY_TYPE[form.type] ?? [];
  if (!form.category) {
    errors.category = "Selecciona una categoría.";
  } else if (!allowedCategories.includes(form.category)) {
    errors.category = "La categoría no corresponde al tipo de movimiento.";
  }

  if (!isValidDateString(form.date)) {
    errors.date = "Selecciona una fecha válida.";
  }

  if (form.note.trim().length > MAX_NOTE_LENGTH) {
    errors.note = `La nota no puede superar ${MAX_NOTE_LENGTH} caracteres.`;
  }

  return errors;
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#EF4444]"
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

function inputClasses(hasError) {
  return `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#1E1B4B] placeholder:text-slate-400 shadow-2xs transition-colors focus:outline-none focus:ring-2 ${
    hasError
      ? "border-red-300 focus:border-[#EF4444] focus:ring-red-100"
      : "border-slate-200 focus:border-[#1E1B4B] focus:ring-indigo-100"
  }`;
}

export default function TransactionForm({ onNavigate }) {
  const { addTransaction } = useFinance();

  const [form, setForm] = useState(() => createEmptyForm());
  const [errors, setErrors] = useState({});
  const [lastSaved, setLastSaved] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Bloqueo síncrono contra doble clic / doble Enter antes de re-renderizar
  const submitLockRef = useRef(false);
  const unlockTimerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(unlockTimerRef.current);
  }, []);

  const isIncome = form.type === "income";
  const categories = CATEGORIES_BY_TYPE[form.type];

  const clearError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    clearError(field);
    setLastSaved(null);
  };

  const handleTypeChange = (nextType) => {
    if (nextType === form.type) return;
    setForm((prev) => ({
      ...prev,
      type: nextType,
      // Si la categoría actual no existe en el nuevo tipo, se reinicia
      category: CATEGORIES_BY_TYPE[nextType].includes(prev.category)
        ? prev.category
        : "",
    }));
    clearError("category");
    setLastSaved(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (submitLockRef.current) return;

    const validationErrors = validateForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setLastSaved(null);
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);

    // Misma estructura que usa FinanceContext (id lo genera addTransaction)
    const transaction = {
      title: form.title.trim(),
      amount: Number(form.amount),
      type: form.type,
      category: form.category,
      date: form.date,
      note: form.note.trim(),
    };

    addTransaction(transaction);

    setLastSaved(transaction);
    // Se conserva el tipo elegido para facilitar registros consecutivos
    setForm(createEmptyForm(form.type));
    setErrors({});

    unlockTimerRef.current = setTimeout(() => {
      submitLockRef.current = false;
      setIsSubmitting(false);
    }, SUBMIT_LOCK_MS);
  };

  const handleReset = () => {
    setForm(createEmptyForm(form.type));
    setErrors({});
    setLastSaved(null);
  };

  const errorCount = Object.keys(errors).length;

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
            Captura tus ingresos y gastos universitarios. Se guardan
            automáticamente en este dispositivo.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("history")}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#1E1B4B] shadow-xs transition-colors hover:bg-slate-50 cursor-pointer"
        >
          <ReceiptText className="h-4 w-4" />
          Ver historial
        </button>
      </div>

      <div className="mx-auto max-w-2xl space-y-4">
        {/* Confirmación de registro exitoso */}
        {lastSaved && (
          <div
            role="status"
            aria-live="polite"
            className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]" />
              <div>
                <p className="text-sm font-bold text-[#1E1B4B]">
                  ¡Movimiento registrado!
                </p>
                <p className="text-xs text-slate-600">
                  {lastSaved.type === "income" ? "Ingreso" : "Gasto"} «
                  {lastSaved.title}» por{" "}
                  <span
                    className={`font-semibold ${
                      lastSaved.type === "income"
                        ? "text-[#10B981]"
                        : "text-[#EF4444]"
                    }`}
                  >
                    {formatCurrency(lastSaved.amount)}
                  </span>{" "}
                  en {lastSaved.category}.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 pl-8 sm:pl-0">
              <button
                type="button"
                onClick={() => onNavigate("history")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E1B4B] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-950 cursor-pointer"
              >
                Ver en historial
              </button>
              <button
                type="button"
                onClick={() => setLastSaved(null)}
                aria-label="Cerrar confirmación"
                className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-emerald-100 hover:text-[#1E1B4B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Formulario */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8"
        >
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-[#1E1B4B]">
              Datos del movimiento
            </h2>
            <p className="text-xs text-slate-500">
              Los campos marcados con * son obligatorios.
            </p>
          </div>

          {errorCount > 0 && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-[#EF4444]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                {errorCount === 1
                  ? "Revisa el campo marcado antes de registrar."
                  : `Revisa los ${errorCount} campos marcados antes de registrar.`}
              </span>
            </div>
          )}

          {/* Selector de tipo */}
          <fieldset className="mt-5">
            <legend className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Tipo de movimiento *
            </legend>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleTypeChange("income")}
                aria-pressed={isIncome}
                className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                  isIncome
                    ? "border-[#10B981] bg-[#10B981] text-white shadow-xs"
                    : "border-emerald-200 bg-emerald-50/70 text-[#10B981] hover:bg-emerald-50"
                }`}
              >
                <ArrowUpRight className="h-4 w-4" />
                <span>Ingreso</span>
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange("expense")}
                aria-pressed={!isIncome}
                className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                  !isIncome
                    ? "border-[#EF4444] bg-[#EF4444] text-white shadow-xs"
                    : "border-red-200 bg-red-50/70 text-[#EF4444] hover:bg-red-50"
                }`}
              >
                <ArrowDownRight className="h-4 w-4" />
                <span>Gasto</span>
              </button>
            </div>
          </fieldset>

          <div className="mt-5 space-y-4">
            {/* Concepto */}
            <div>
              <label
                htmlFor="tx-title"
                className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                <FileText className="h-3.5 w-3.5 text-[#1E1B4B]" />
                Concepto *
              </label>
              <input
                id="tx-title"
                type="text"
                value={form.title}
                onChange={(e) => updateField("title", e.target.value)}
                placeholder={
                  isIncome
                    ? "Ej. Beca, pago por proyecto"
                    : "Ej. Comida en la cafetería"
                }
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? "tx-title-error" : undefined}
                className={inputClasses(errors.title)}
              />
              <FieldError id="tx-title-error" message={errors.title} />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Monto */}
              <div>
                <label
                  htmlFor="tx-amount"
                  className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500"
                >
                  <CircleDollarSign className="h-3.5 w-3.5 text-[#1E1B4B]" />
                  Monto (MXN) *
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-sm font-semibold text-slate-400">
                    $
                  </span>
                  <input
                    id="tx-amount"
                    type="number"
                    inputMode="decimal"
                    min="0.01"
                    step="0.01"
                    value={form.amount}
                    onChange={(e) => updateField("amount", e.target.value)}
                    placeholder="0.00"
                    aria-invalid={Boolean(errors.amount)}
                    aria-describedby={
                      errors.amount ? "tx-amount-error" : undefined
                    }
                    className={`${inputClasses(errors.amount)} pl-7`}
                  />
                </div>
                <FieldError id="tx-amount-error" message={errors.amount} />
              </div>

              {/* Categoría dinámica según el tipo */}
              <div>
                <label
                  htmlFor="tx-category"
                  className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500"
                >
                  <Tag className="h-3.5 w-3.5 text-[#1E1B4B]" />
                  Categoría *
                </label>
                <select
                  id="tx-category"
                  value={form.category}
                  onChange={(e) => updateField("category", e.target.value)}
                  aria-invalid={Boolean(errors.category)}
                  aria-describedby={
                    errors.category ? "tx-category-error" : undefined
                  }
                  className={`${inputClasses(errors.category)} cursor-pointer`}
                >
                  <option value="">
                    {isIncome
                      ? "Selecciona categoría de ingreso"
                      : "Selecciona categoría de gasto"}
                  </option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <FieldError id="tx-category-error" message={errors.category} />
              </div>
            </div>

            {/* Fecha */}
            <div>
              <label
                htmlFor="tx-date"
                className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                <Calendar className="h-3.5 w-3.5 text-[#1E1B4B]" />
                Fecha *
              </label>
              <input
                id="tx-date"
                type="date"
                value={form.date}
                onChange={(e) => updateField("date", e.target.value)}
                aria-invalid={Boolean(errors.date)}
                aria-describedby={errors.date ? "tx-date-error" : undefined}
                className={`${inputClasses(errors.date)} sm:max-w-xs`}
              />
              <FieldError id="tx-date-error" message={errors.date} />
            </div>

            {/* Nota opcional */}
            <div>
              <label
                htmlFor="tx-note"
                className="mb-1.5 flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                <span className="flex items-center gap-2">
                  <StickyNote className="h-3.5 w-3.5 text-[#1E1B4B]" />
                  Nota (opcional)
                </span>
                <span
                  className={`font-medium normal-case tracking-normal ${
                    form.note.trim().length > MAX_NOTE_LENGTH
                      ? "text-[#EF4444]"
                      : "text-slate-400"
                  }`}
                >
                  {form.note.trim().length}/{MAX_NOTE_LENGTH}
                </span>
              </label>
              <textarea
                id="tx-note"
                rows={3}
                value={form.note}
                onChange={(e) => updateField("note", e.target.value)}
                placeholder="Detalle breve del movimiento"
                aria-invalid={Boolean(errors.note)}
                aria-describedby={errors.note ? "tx-note-error" : undefined}
                className={`${inputClasses(errors.note)} resize-none`}
              />
              <FieldError id="tx-note-error" message={errors.note} />
            </div>
          </div>

          {/* Acciones */}
          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 cursor-pointer"
            >
              Limpiar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              <PlusCircle className="h-4 w-4" />
              {isSubmitting ? "Registrando..." : "Registrar movimiento"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
