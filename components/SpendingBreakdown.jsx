import { formatCurrency, formatPercent } from "../lib/formatters";

const palette = ["#c96a39", "#2c7a67", "#d9a441", "#8b5cf6", "#dd6b88", "#4b7bec"];

export default function SpendingBreakdown({ data }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const topCategory = data[0];

  if (!data.length) {
    return (
      <section className="panel">
        <div className="panel-header">
          <span className="eyebrow">Category View</span>
          <h2>Spending breakdown</h2>
          <p>No expense data available yet.</p>
        </div>
      </section>
    );
  }

  const gradient = data
    .map((item, index) => {
      const start = data
        .slice(0, index)
        .reduce((sum, current) => sum + (current.value / total) * 100, 0);
      const end = start + (item.value / total) * 100;
      return `${palette[index % palette.length]} ${start}% ${end}%`;
    })
    .join(", ");

  return (
    <section className="panel breakdown-panel">
      <div className="panel-header">
        <span className="eyebrow">Category View</span>
        <h2>Spending breakdown</h2>
        <p>Where expense activity is concentrated right now.</p>
      </div>

      <div className="donut-shell">
        <div className="donut-wrap">
          <div className="donut" style={{ background: `conic-gradient(${gradient})` }}>
            <div className="donut-center">
              <span className="summary-label">Expenses</span>
              <strong>{formatCurrency(total)}</strong>
            </div>
          </div>

          <div className="breakdown-highlight">
            <span className="summary-label">Top category</span>
            <strong>{topCategory.label}</strong>
            <p>{formatPercent(topCategory.value / total)} of total expenses</p>
          </div>
        </div>

        <div className="breakdown-legend">
          {data.map((item, index) => (
            <div className="legend-item" key={item.label}>
              <div className="legend-main">
                <span
                  className="legend-swatch"
                  style={{ background: palette[index % palette.length] }}
                />
                <div className="legend-copy">
                  <span className="legend-label">{item.label}</span>
                  <div className="legend-details">
                    <span className="legend-share">{formatPercent(item.value / total)}</span>
                    <strong className="legend-value">{formatCurrency(item.value)}</strong>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
