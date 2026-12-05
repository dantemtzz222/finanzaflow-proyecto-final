"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Calendar, PiggyBank, PlusCircle, Target } from "lucide-react";
import { useFinance } from "@/context/FinanceContext";

const currencyFormatter = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat("es-MX", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function formatCurrency(amount) {
  return currencyFormatter.format(amount);
}

function toCents(amount) {
  return Math.round(amount * 100);
}

function parseCents(value) {
  const text = value.trim();
  if (!/^(?:\d+(?:[.,]\d{0,2})?|[.,]\d{1,2})$/.test(text)) return null;

  const [whole, fraction = ""] = text.split(/[.,]/);
  const cents = Number(whole + fraction.padEnd(2, "0"));
  return Number.isSafeInteger(cents) && toCents(cents / 100) === cents ? cents : null;
}

function getTodayLocal() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return [today.getFullYear(), month, day].join("-");
}

function parseLocalDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(value + "T12:00:00");
  const valid = date.getFullYear() === year && date.getMonth() + 1 === month && date.getDate() === day;
  return valid ? date : null;
}

function GoalField({ id, label, error, ...inputProps }) {
  const errorId = id + "-error";

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]">
        {label}
      </label>
      <input
        {...inputProps}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={
          "min-h-11 w-full min-w-0 rounded-xl border bg-white px-3.5 py-2.5 text-base text-[#1E1B4B] placeholder:text-slate-400 focus:outline-none focus:ring-2 sm:text-sm " +
          (error
            ? "border-red-300 focus:border-red-500 focus:ring-red-100"
            : "border-slate-200 focus:border-[#1E1B4B] focus:ring-indigo-100")
        }
      />
      {error && <p id={errorId} className="mt-1.5 text-xs font-medium text-red-700">{error}</p>}
    </div>
  );
}

function CreateGoalForm({ goals, addGoal }) {
  const [errors, setErrors] = useState({});
  const [attempt, setAttempt] = useState(null);
  const [minimumDate] = useState(getTodayLocal);
  const formRef = useRef(null);
  const submitLock = useRef(false);

  const saved = attempt && goals.some((goal) =>
    !attempt.previousIds.has(goal.id) &&
    goal.title === attempt.title &&
    goal.category === attempt.category &&
    goal.deadline === attempt.deadline &&
    goal.targetAmount === attempt.targetAmount
  );

  useEffect(() => {
    if (saved) formRef.current?.reset();
    else if (attempt) submitLock.current = false;
  }, [attempt, saved]);

  function handleChange(event) {
    submitLock.current = false;
    if (attempt) setAttempt(null);

    const { name } = event.target;
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (submitLock.current) return;

    const fields = new FormData(event.currentTarget);
    const title = fields.get("title").trim();
    const category = fields.get("category").trim();
    const deadline = fields.get("deadline");
    const target = parseCents(fields.get("targetAmount"));
    const initialValue = fields.get("currentAmount").trim();
    const initial = initialValue ? parseCents(initialValue) : 0;
    const nextErrors = {};

    if (!title) nextErrors.title = "Escribe el nombre de la meta.";
    if (!category) nextErrors.category = "Escribe una categoría.";
    if (target === null || target <= 0) {
      nextErrors.targetAmount = "Ingresa un objetivo mayor a $0.00 con hasta dos decimales.";
    }
    if (initial === null) {
      nextErrors.currentAmount = "Ingresa un ahorro inicial válido, de $0.00 o más y con hasta dos decimales.";
    } else if (target > 0 && initial > target) {
      nextErrors.currentAmount = "El ahorro inicial debe ser igual o menor que el objetivo.";
    }
    if (!parseLocalDate(deadline)) {
      nextErrors.deadline = "Selecciona una fecha válida.";
    } else if (deadline < getTodayLocal()) {
      nextErrors.deadline = "Elige la fecha de hoy o una fecha posterior.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setAttempt(null);
      return;
    }

    const goal = { title, category, deadline, targetAmount: target / 100, currentAmount: initial / 100 };
    submitLock.current = true;
    setAttempt({
      title,
      category,
      deadline,
      targetAmount: goal.targetAmount,
      previousIds: new Set(goals.map(({ id }) => id)),
    });
    addGoal(goal);
  }

  return (
    <section aria-labelledby="create-goal-title" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
          <PlusCircle className="h-4 w-4" />
        </span>
        <h2 id="create-goal-title" className="text-base font-bold text-[#1E1B4B]">Crear una meta</h2>
      </div>

      <form ref={formRef} onChange={handleChange} onSubmit={handleSubmit} noValidate className="space-y-4">
        <GoalField id="goal-title" name="title" label="Nombre de la meta" placeholder="Material universitario" required error={errors.title} />
        <GoalField id="goal-category" name="category" label="Categoría" placeholder="Educación" required error={errors.category} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <GoalField id="goal-target" name="targetAmount" label="Monto objetivo (MXN)" inputMode="decimal" placeholder="0.00" required error={errors.targetAmount} />
          <GoalField id="goal-initial" name="currentAmount" label="Ahorro inicial (opcional)" inputMode="decimal" placeholder="0.00" error={errors.currentAmount} />
        </div>
        <GoalField id="goal-deadline" type="date" name="deadline" label="Fecha límite" min={minimumDate} required error={errors.deadline} />

        <button
          type="submit"
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#1E1B4B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-950"
        >
          Crear meta
        </button>
        {Object.values(errors).some(Boolean) && (
          <p role="alert" className="text-sm text-red-700">Revisa los campos marcados.</p>
        )}
        {attempt && (
          saved ? (
            <p role="status" className="text-sm font-medium text-emerald-700">Meta creada correctamente.</p>
          ) : (
            <p role="alert" className="text-sm text-red-700">No se pudo guardar la meta. Inténtalo de nuevo.</p>
          )
        )}
      </form>
    </section>
  );
}

function SavingsGoalCard({ goal, contributeToGoal }) {
  const contributionId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(null);
  const formRef = useRef(null);
  const submitLock = useRef(false);

  const current = toCents(goal.currentAmount);
  const target = toCents(goal.targetAmount);
  const remaining = Math.max(0, target - current);
  const completed = remaining === 0;
  const progress = completed ? 100 : Math.max(0, Math.min(99, Math.floor((current * 100) / target)));
  const deadline = parseLocalDate(goal.deadline);
  const recorded = attempt && current >= attempt.expectedCents;

  useEffect(() => {
    if (recorded) formRef.current?.reset();
    else if (attempt) submitLock.current = false;
  }, [attempt, recorded]);

  function clearContributionFeedback() {
    submitLock.current = false;
    setError("");
    setAttempt(null);
  }

  function handleContribution(event) {
    event.preventDefault();
    if (submitLock.current || completed) return;

    const fields = new FormData(event.currentTarget);
    const cents = parseCents(fields.get("contribution"));

    if (cents === null || cents <= 0) {
      setError("Ingresa un abono mayor a $0.00 con hasta dos decimales.");
      return;
    }
    if (cents > remaining) {
      setError("El abono debe ser igual o menor que el monto pendiente de " + formatCurrency(remaining / 100) + ".");
      return;
    }

    const expectedCents = current + cents;
    const nextAmount = cents === remaining ? goal.targetAmount : expectedCents / 100;
    let contribution = nextAmount - goal.currentAmount;
    if (cents === remaining && goal.currentAmount + contribution < goal.targetAmount) {
      // The provider caps the result at the target. Cover any rounding gap in the final sum.
      contribution += Number.EPSILON * goal.targetAmount;
    }

    submitLock.current = true;
    setError("");
    setAttempt({ cents, expectedCents });
    contributeToGoal(goal.id, contribution);
  }

  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold wrap-anywhere text-slate-600">{goal.category}</p>
          <h3 className="mt-1 text-lg font-bold wrap-anywhere text-[#1E1B4B]">{goal.title}</h3>
        </div>
        <span className={
          "shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold " +
          (completed ? "bg-emerald-50 text-emerald-800" : "bg-indigo-50 text-[#1E1B4B]")
        }>
          {completed ? "Completada" : "Activa"}
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3">
        <div className="min-w-0">
          <dt className="text-xs text-slate-600">Ahorrado</dt>
          <dd className="mt-0.5 text-sm font-bold wrap-anywhere text-emerald-700">{formatCurrency(goal.currentAmount)}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-xs text-slate-600">Objetivo</dt>
          <dd className="mt-0.5 text-sm font-bold wrap-anywhere text-[#1E1B4B]">{formatCurrency(goal.targetAmount)}</dd>
        </div>
      </dl>

      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-slate-600">Avance</span>
          <span className="font-bold tabular-nums text-emerald-700">{progress}%</span>
        </div>
        <div
          role="progressbar"
          aria-label={"Avance de " + goal.title}
          aria-valuenow={progress}
          className="h-2.5 overflow-hidden rounded-full bg-slate-100"
        >
          <div className="h-full rounded-full bg-[#10B981] transition-all" style={{ width: progress + "%" }} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-slate-100 pt-3 text-xs">
        <span className="inline-flex items-center gap-1.5 text-slate-600">
          <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-500" />
          {deadline ? <>Vence el <time dateTime={goal.deadline}>{dateFormatter.format(deadline)}</time></> : "Sin fecha límite"}
        </span>
        <span className="font-semibold text-[#1E1B4B]">Faltan {formatCurrency(remaining / 100)}</span>
      </div>

      <button
        type="button"
        aria-expanded={isOpen && !completed}
        aria-controls={isOpen && !completed ? contributionId : undefined}
        disabled={completed}
        onClick={() => {
          clearContributionFeedback();
          setIsOpen(!isOpen);
        }}
        className="mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-500"
      >
        {isOpen && !completed ? "Cancelar abono" : "Abonar"}
      </button>

      {isOpen && !completed && (
        <form id={contributionId} ref={formRef} onChange={clearContributionFeedback} onSubmit={handleContribution} noValidate className="mt-3 space-y-3">
          <GoalField id={contributionId + "-amount"} name="contribution" label="Monto del abono (MXN)" inputMode="decimal" placeholder="0.00" required error={error || undefined} />
          <button
            type="submit"
            className="inline-flex min-h-10 w-full items-center justify-center rounded-xl bg-[#1E1B4B] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-950"
          >
            Registrar abono
          </button>
          {error && <span role="alert" className="sr-only">{error}</span>}
        </form>
      )}
      {attempt && (
        recorded ? (
          <p role="status" className="mt-3 text-sm font-medium text-emerald-700">
            Abono de {formatCurrency(attempt.cents / 100)} registrado.
          </p>
        ) : (
          <p role="alert" className="mt-3 text-sm text-red-700">No se pudo guardar el abono. Inténtalo de nuevo.</p>
        )
      )}
    </article>
  );
}

export default function SavingsGoals() {
  const { goals, summary, isLoaded, addGoal, contributeToGoal } = useFinance();

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1E1B4B] sm:text-3xl">Metas de Ahorro</h1>
          <p className="mt-1 text-sm text-slate-600">
            Tus abonos solo aumentan el ahorro de la meta. El balance se calcula con tus ingresos y gastos.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <PiggyBank className="h-5 w-5" />
          </span>
          <dl className="grid min-w-0 flex-1 grid-cols-2 gap-x-3 sm:gap-x-6">
            <div className="min-w-0">
              <dt className="text-xs font-semibold text-slate-600">Total ahorrado</dt>
              <dd className="mt-0.5 text-base font-bold wrap-anywhere text-emerald-700">
                {isLoaded ? formatCurrency(summary.totalSaved) : "—"}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs font-semibold text-slate-600">Objetivo total</dt>
              <dd className="mt-0.5 text-base font-bold wrap-anywhere text-[#1E1B4B]">
                {isLoaded ? formatCurrency(summary.totalGoalTarget) : "—"}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {isLoaded ? (
        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <CreateGoalForm goals={goals} addGoal={addGoal} />
          </div>
          <section aria-labelledby="savings-goals-list-title" className="min-w-0 lg:col-span-7">
            <div className="mb-3 flex items-center gap-2">
              <Target className="h-4 w-4 text-emerald-700" />
              <h2 id="savings-goals-list-title" className="text-base font-bold text-[#1E1B4B]">Tus metas</h2>
            </div>
            {goals.length ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {goals.map((goal) => (
                  <SavingsGoalCard key={goal.id} goal={goal} contributeToGoal={contributeToGoal} />
                ))}
              </div>
            ) : (
              <p className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600 shadow-xs">
                Aún no tienes metas de ahorro. Crea una para empezar.
              </p>
            )}
          </section>
        </div>
      ) : (
        <p role="status" className="text-sm text-slate-600">Cargando tus metas…</p>
      )}
    </section>
  );
}
