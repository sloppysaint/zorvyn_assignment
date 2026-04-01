export default function HeaderBar({
  role,
  theme,
  onRoleChange,
  onThemeToggle,
  onReset
}) {
  return (
    <section className="hero-panel">
      <div className="hero-top">
        <div className="headline">
          <span className="eyebrow">Financial Activity</span>
          <h1>Understand every rupee with one glance.</h1>
          <p>
            Track balances, scan transactions, and spot spending shifts.
          </p>
        </div>

        <div className="viewer-note">
          <strong>Role behavior</strong>
          <p className="micro-copy">
            Viewer mode is read-only. Admin mode unlocks add and edit controls
            so you can demonstrate permissions without backend logic.
          </p>
        </div>
      </div>

      <div className="hero-actions">
        <label className="control-block">
          <span className="field-label">Role</span>
          <select value={role} onChange={(event) => onRoleChange(event.target.value)}>
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </label>

        <button className="action-button" onClick={onThemeToggle}>
          Switch to {theme === "light" ? "dark" : "light"} mode
        </button>

        <button className="action-button primary" onClick={onReset}>
          Restore sample data
        </button>
      </div>
    </section>
  );
}
