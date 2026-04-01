import { formatCurrency } from "../lib/formatters";

export default function TrendChart({ data }) {
  const maxValue = Math.max(
    ...data.flatMap((item) => [item.income, item.expense]),
    1
  );

  const totalIncome = data.reduce((sum, item) => sum + item.income, 0);
  const totalExpense = data.reduce((sum, item) => sum + item.expense, 0);

  return (
    <section className="panel chart-card">
      <div className="panel-header">
        <span className="eyebrow">Time Based View</span>
        <h2>Balance trend</h2>
        <p>Monthly inflow and outflow across the sample transaction history.</p>
      </div>

      <div className="chart-shell">
        {data.map((item) => {
          const incomeHeight = (item.income / maxValue) * 100;
          const expenseHeight = (item.expense / maxValue) * 100;

          return (
            <div className="chart-column" key={item.label}>
              <div className="bar-stack">
                <div
                  className="bar-segment income"
                  style={{ height: `${incomeHeight}%` }}
                  title={`Income ${formatCurrency(item.income)}`}
                />
                <div
                  className="bar-segment expense"
                  style={{ height: `${expenseHeight}%` }}
                  title={`Expense ${formatCurrency(item.expense)}`}
                />
              </div>
              <span className="chart-label">{item.label}</span>
            </div>
          );
        })}
      </div>

      <div className="chart-stats">
        <div className="stat-pill">
          <div className="summary-label">Total income tracked</div>
          <strong>{formatCurrency(totalIncome)}</strong>
        </div>
        <div className="stat-pill">
          <div className="summary-label">Total expenses tracked</div>
          <strong>{formatCurrency(totalExpense)}</strong>
        </div>
      </div>
    </section>
  );
}
