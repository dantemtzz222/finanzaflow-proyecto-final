"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

const STORAGE_KEYS = {
  TRANSACTIONS: "finanzaflow_transactions_v1",
  GOALS: "finanzaflow_goals_v1",
};

const STORAGE_CHANGE_EVENT = "finanzaflow:storage-change";

export const INITIAL_TRANSACTIONS = [
  {
    id: "tx-1",
    title: "Beca / Mesada",
    amount: 3500,
    type: "income",
    category: "Ingresos",
    date: "2026-12-01",
    note: "Apoyo mensual universitario",
  },
  {
    id: "tx-2",
    title: "Comida CUCEI",
    amount: 95,
    type: "expense",
    category: "Alimentación",
    date: "2026-12-02",
    note: "Menú del día en cafetería",
  },
  {
    id: "tx-3",
    title: "Transporte",
    amount: 120,
    type: "expense",
    category: "Transporte",
    date: "2026-12-02",
    note: "Recarga tarjeta Mi Movilidad",
  },
  {
    id: "tx-4",
    title: "Material escolar",
    amount: 240,
    type: "expense",
    category: "Educación",
    date: "2026-12-03",
    note: "Copias y libreta de laboratorio",
  },
  {
    id: "tx-5",
    title: "Café",
    amount: 65,
    type: "expense",
    category: "Antojos",
    date: "2026-12-03",
    note: "Café americano antes de clase",
  },
];

export const INITIAL_GOALS = [
  {
    id: "goal-1",
    title: "Laptop Nueva",
    targetAmount: 18000,
    currentAmount: 7200,
    deadline: "2027-06-15",
    category: "Tecnología",
  },
  {
    id: "goal-2",
    title: "Viaje de Graduación",
    targetAmount: 12000,
    currentAmount: 3600,
    deadline: "2027-12-01",
    category: "Experiencias",
  },
];

const snapshotCache = {
  [STORAGE_KEYS.TRANSACTIONS]: { raw: null, data: INITIAL_TRANSACTIONS },
  [STORAGE_KEYS.GOALS]: { raw: null, data: INITIAL_GOALS },
};

function subscribeStorage(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_CHANGE_EVENT, callback);
  };
}

function emptySubscribe() {
  return () => {};
}

function getStoredSnapshot(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;

    const cached = snapshotCache[key];
    if (cached && cached.raw === raw) {
      return cached.data;
    }

    const parsed = JSON.parse(raw);
    const data = Array.isArray(parsed) ? parsed : fallback;
    snapshotCache[key] = { raw, data };
    return data;
  } catch {
    return fallback;
  }
}

function writeStoredValue(key, nextValue) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(nextValue);
    snapshotCache[key] = { raw: serialized, data: nextValue };
    window.localStorage.setItem(key, serialized);
    window.dispatchEvent(new Event(STORAGE_CHANGE_EVENT));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

const FinanceContext = createContext(null);

export function FinanceProvider({ children }) {
  const isLoaded = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const transactions = useSyncExternalStore(
    subscribeStorage,
    () => getStoredSnapshot(STORAGE_KEYS.TRANSACTIONS, INITIAL_TRANSACTIONS),
    () => INITIAL_TRANSACTIONS
  );

  const goals = useSyncExternalStore(
    subscribeStorage,
    () => getStoredSnapshot(STORAGE_KEYS.GOALS, INITIAL_GOALS),
    () => INITIAL_GOALS
  );

  // Ensure localStorage is seeded with default demo data on first visit
  useEffect(() => {
    try {
      if (!window.localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)) {
        writeStoredValue(STORAGE_KEYS.TRANSACTIONS, INITIAL_TRANSACTIONS);
      }
      if (!window.localStorage.getItem(STORAGE_KEYS.GOALS)) {
        writeStoredValue(STORAGE_KEYS.GOALS, INITIAL_GOALS);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const addTransaction = useCallback(
    (transaction) => {
      const newTransaction = {
        id: `tx-${Date.now()}`,
        ...transaction,
        amount: Number(transaction.amount),
      };
      writeStoredValue(STORAGE_KEYS.TRANSACTIONS, [
        newTransaction,
        ...transactions,
      ]);
    },
    [transactions]
  );

  const deleteTransaction = useCallback(
    (id) => {
      writeStoredValue(
        STORAGE_KEYS.TRANSACTIONS,
        transactions.filter((item) => item.id !== id)
      );
    },
    [transactions]
  );

  const addGoal = useCallback(
    (goal) => {
      const newGoal = {
        id: `goal-${Date.now()}`,
        ...goal,
        targetAmount: Number(goal.targetAmount),
        currentAmount: Number(goal.currentAmount || 0),
      };
      writeStoredValue(STORAGE_KEYS.GOALS, [...goals, newGoal]);
    },
    [goals]
  );

  const contributeToGoal = useCallback(
    (id, amount) => {
      const numericAmount = Number(amount);
      if (Number.isNaN(numericAmount) || numericAmount <= 0) return;

      writeStoredValue(
        STORAGE_KEYS.GOALS,
        goals.map((goal) =>
          goal.id === id
            ? {
                ...goal,
                currentAmount: Math.min(
                  goal.targetAmount,
                  goal.currentAmount + numericAmount
                ),
              }
            : goal
        )
      );
    },
    [goals]
  );

  const deleteGoal = useCallback(
    (id) => {
      writeStoredValue(
        STORAGE_KEYS.GOALS,
        goals.filter((goal) => goal.id !== id)
      );
    },
    [goals]
  );

  const resetDemoData = useCallback(() => {
    writeStoredValue(STORAGE_KEYS.TRANSACTIONS, INITIAL_TRANSACTIONS);
    writeStoredValue(STORAGE_KEYS.GOALS, INITIAL_GOALS);
  }, []);

  const summary = useMemo(() => {
    const totalIncome = transactions
      .filter((tx) => tx.type === "income")
      .reduce((acc, tx) => acc + Number(tx.amount), 0);

    const totalExpenses = transactions
      .filter((tx) => tx.type === "expense")
      .reduce((acc, tx) => acc + Number(tx.amount), 0);

    const balance = totalIncome - totalExpenses;
    const totalSaved = goals.reduce(
      (acc, goal) => acc + Number(goal.currentAmount),
      0
    );
    const totalGoalTarget = goals.reduce(
      (acc, goal) => acc + Number(goal.targetAmount),
      0
    );

    return {
      totalIncome,
      totalExpenses,
      balance,
      totalSaved,
      totalGoalTarget,
    };
  }, [transactions, goals]);

  const value = {
    transactions,
    goals,
    isLoaded,
    summary,
    addTransaction,
    deleteTransaction,
    addGoal,
    contributeToGoal,
    deleteGoal,
    resetDemoData,
  };

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error("useFinance debe usarse dentro de un FinanceProvider");
  }
  return context;
}
