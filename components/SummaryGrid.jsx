import { formatCurrency } from "../lib/formatters";

function SummaryCard({ label, value, hint }) {
  return (
    <article className="summary-card">
      <span className="summary-label">{label}</span>
      <strong className="summary-value">{value}</strong>
      <span className="summary-trend">{hint}</span>
    </article>
  );
}

export default function SummaryGrid({ summary, latestChange }) {
  return (
    <section className="summary-grid">
      <SummaryCard
        label="Total Balance"
        value={formatCurrency(summary.balance)}
        hint={`${summary.netDirection} from last month`}
      />
      <SummaryCard
        label="Income"
        value={formatCurrency(summary.income)}
        hint={`${summary.incomeCount} income transactions`}
      />
      <SummaryCard
        label="Expenses"
        value={formatCurrency(summary.expenses)}
        hint={`${summary.expenseCount} expense transactions`}
      />
      <SummaryCard
        label="Latest Activity"
        value={latestChange}
        hint="Updated live from local state"
      />
    </section>
  );
}
