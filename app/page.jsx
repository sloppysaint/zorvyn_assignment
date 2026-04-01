"use client";

import { useEffect, useMemo, useState } from "react";
import DashboardShell from "../components/DashboardShell";
import HeaderBar from "../components/HeaderBar";
import SummaryGrid from "../components/SummaryGrid";
import TrendChart from "../components/TrendChart";
import SpendingBreakdown from "../components/SpendingBreakdown";
import TransactionsSection from "../components/TransactionsSection";
import InsightsPanel from "../components/InsightsPanel";
import { useFinanceDashboard } from "../hooks/useFinanceDashboard";

const themeStorageKey = "finance-dashboard-theme";

export default function HomePage() {
  const [theme, setTheme] = useState("light");
  const {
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
  } = useFinanceDashboard();

  useEffect(() => {
    const storedTheme = window.localStorage.getItem(themeStorageKey);
    if (storedTheme === "dark" || storedTheme === "light") {
      setTheme(storedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(themeStorageKey, theme);
  }, [theme]);

  const latestChange = useMemo(() => {
    if (!transactions.length) return "No recent activity";

    const sorted = [...transactions].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );
    const recent = sorted[0];
    return `${recent.category} ${recent.type} on ${new Date(
      recent.date
    ).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}`;
  }, [transactions]);

  return (
    <DashboardShell>
      <HeaderBar
        role={role}
        theme={theme}
        onRoleChange={setRole}
        onThemeToggle={() =>
          setTheme((current) => (current === "light" ? "dark" : "light"))
        }
        onReset={resetData}
      />

      <SummaryGrid summary={summary} latestChange={latestChange} />

      <section className="panel-grid">
        <TrendChart data={monthlyTrend} />
        <SpendingBreakdown data={categoryBreakdown} />
      </section>

      <section className="content-grid">
        <TransactionsSection
          role={role}
          transactions={filteredTransactions}
          filters={filters}
          onFilterChange={setFilter}
          onAddTransaction={addTransaction}
          onEditTransaction={updateTransaction}
        />
        <InsightsPanel insights={insights} summary={summary} />
      </section>
    </DashboardShell>
  );
}
