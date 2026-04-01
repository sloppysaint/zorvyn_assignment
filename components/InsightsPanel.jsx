import { formatCurrency } from "../lib/formatters";

export default function InsightsPanel({ insights, summary }) {
  return (
    <aside className="insights-panel">
      <div className="insights-header">
        <span className="eyebrow">Insights</span>
        <h2>What stands out</h2>
        <p>Simple observations based on the current transaction data.</p>
      </div>

      <article className="insight-card">
        <span className="summary-label">Highest spending category</span>
        <strong>{insights.topCategory.label}</strong>
        <p>{formatCurrency(insights.topCategory.value)} in tracked expenses.</p>
      </article>

      <article className="insight-card">
        <span className="summary-label">Monthly comparison</span>
        <strong>{insights.monthlyComparison.title}</strong>
        <p>{insights.monthlyComparison.note}</p>
      </article>

      <article className="insight-card">
        <span className="summary-label">Useful observation</span>
        <strong>{insights.observation.title}</strong>
        <p>{insights.observation.note}</p>
      </article>

      <article className="insight-card">
        <span className="summary-label">Net position</span>
        <strong>{formatCurrency(summary.balance)}</strong>
        <p>
          {summary.balance >= 0
            ? "The tracked balance remains positive."
            : "Expenses are currently ahead of income."}
        </p>
      </article>
    </aside>
  );
}
