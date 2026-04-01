"use client";

import { useEffect, useMemo, useState } from "react";
import { seedTransactions } from "../data/seedData";

const storageKeys = {
  transactions: "finance-dashboard-transactions",
  role: "finance-dashboard-role"
};

const defaultFilters = {
  search: "",
  type: "all",
  category: "all",
  sort: "date-desc"
};

export function useFinanceDashboard() {
  const [role, setRole] = useState("viewer");
  const [transactions, setTransactions] = useState(seedTransactions);
  const [filters, setFilters] = useState(defaultFilters);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const storedTransactions = window.localStorage.getItem(storageKeys.transactions);
    const storedRole = window.localStorage.getItem(storageKeys.role);

    if (storedTransactions) {
      setTransactions(JSON.parse(storedTransactions));
    }

    if (storedRole) {
      setRole(storedRole);
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(storageKeys.transactions, JSON.stringify(transactions));
  }, [hydrated, transactions]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(storageKeys.role, role);
  }, [hydrated, role]);

  function setFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function addTransaction(transaction) {
    const nextTransaction = {
      ...transaction,
      id: `txn-${Date.now()}`
    };

    setTransactions((current) => [nextTransaction, ...current]);
  }

  function updateTransaction(id, updates) {
    setTransactions((current) =>
      current.map((transaction) =>
        transaction.id === id ? { ...transaction, ...updates, id } : transaction
      )
    );
  }

  function resetData() {
    setTransactions(seedTransactions);
    setRole("viewer");
    setFilters(defaultFilters);
  }

  const filteredTransactions = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const nextTransactions = transactions.filter((transaction) => {
      const matchesSearch =
        !query ||
        transaction.category.toLowerCase().includes(query) ||
        transaction.description.toLowerCase().includes(query);
      const matchesType =
        filters.type === "all" || transaction.type === filters.type;
      const matchesCategory =
        filters.category === "all" || transaction.category === filters.category;

      return matchesSearch && matchesType && matchesCategory;
    });

    return nextTransactions.sort((a, b) => {
      if (filters.sort === "date-asc") {
        return new Date(a.date) - new Date(b.date);
      }

      if (filters.sort === "amount-desc") {
        return b.amount - a.amount;
      }

      if (filters.sort === "amount-asc") {
        return a.amount - b.amount;
      }

      return new Date(b.date) - new Date(a.date);
    });
  }, [filters, transactions]);

  const summary = useMemo(() => {
    const incomeTransactions = transactions.filter((item) => item.type === "income");
    const expenseTransactions = transactions.filter((item) => item.type === "expense");
    const income = incomeTransactions.reduce((sum, item) => sum + item.amount, 0);
    const expenses = expenseTransactions.reduce((sum, item) => sum + item.amount, 0);
    const balance = income - expenses;

    const byMonth = transactions.reduce((accumulator, transaction) => {
      const key = transaction.date.slice(0, 7);
      accumulator[key] = accumulator[key] || { income: 0, expense: 0 };
      accumulator[key][transaction.type] += transaction.amount;
      return accumulator;
    }, {});

    const months = Object.keys(byMonth).sort();
    const latestMonth = months[months.length - 1];
    const previousMonth = months[months.length - 2];
    const latestNet = latestMonth
      ? byMonth[latestMonth].income - byMonth[latestMonth].expense
      : 0;
    const previousNet = previousMonth
      ? byMonth[previousMonth].income - byMonth[previousMonth].expense
      : 0;

    return {
      income,
      expenses,
      balance,
      incomeCount: incomeTransactions.length,
      expenseCount: expenseTransactions.length,
      netDirection:
        latestNet >= previousNet ? "Improved cash position" : "Softer cash position"
    };
  }, [transactions]);

  const monthlyTrend = useMemo(() => {
    const grouped = transactions.reduce((accumulator, transaction) => {
      const monthKey = transaction.date.slice(0, 7);
      accumulator[monthKey] = accumulator[monthKey] || { income: 0, expense: 0 };
      accumulator[monthKey][transaction.type] += transaction.amount;
      return accumulator;
    }, {});

    return Object.entries(grouped)
      .sort(([a], [b]) => new Date(a) - new Date(b))
      .map(([month, values]) => ({
        label: new Date(`${month}-01`).toLocaleDateString("en-US", {
          month: "short"
        }),
        income: values.income,
        expense: values.expense
      }));
  }, [transactions]);

  const categoryBreakdown = useMemo(() => {
    const grouped = transactions
      .filter((item) => item.type === "expense")
      .reduce((accumulator, transaction) => {
        accumulator[transaction.category] =
          (accumulator[transaction.category] || 0) + transaction.amount;
        return accumulator;
      }, {});

    return Object.entries(grouped)
      .map(([label, value]) => ({ label, value }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const insights = useMemo(() => {
    const topCategory = categoryBreakdown[0] || { label: "None yet", value: 0 };

    const currentMonth = monthlyTrend[monthlyTrend.length - 1] || {
      income: 0,
      expense: 0,
      label: "Current"
    };
    const previousMonth = monthlyTrend[monthlyTrend.length - 2] || {
      income: 0,
      expense: 0,
      label: "Previous"
    };

    const currentNet = currentMonth.income - currentMonth.expense;
    const previousNet = previousMonth.income - previousMonth.expense;
    const direction = currentNet >= previousNet ? "ahead" : "behind";

    const observation =
      topCategory.value > summary.expenses * 0.35
        ? {
            title: "Spending is concentrated",
            note: `${topCategory.label} accounts for a large share of total expenses.`
          }
        : {
            title: "Spending is diversified",
            note: "No single category dominates the current expense mix."
          };

    return {
      topCategory,
      monthlyComparison: {
        title: `${currentMonth.label} is ${direction} ${previousMonth.label}`,
        note: `Net flow moved from ${previousNet.toFixed(0)} to ${currentNet.toFixed(0)} month over month.`
      },
      observation
    };
  }, [categoryBreakdown, monthlyTrend, summary.expenses]);

  return {
    role,
    setRole,
    transactions,
    filteredTransactions,
    filters,
    setFilter,
    summary,
    insights,
    monthlyTrend,
    categoryBreakdown,
    addTransaction,
    updateTransaction,
    resetData
  };
}
