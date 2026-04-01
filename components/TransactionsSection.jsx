import { useEffect, useState } from "react";
import { formatCurrency, formatDate } from "../lib/formatters";

const defaultDraft = {
  id: "",
  date: "",
  description: "",
  amount: "",
  category: "Food",
  type: "expense"
};

export default function TransactionsSection({
  role,
  transactions,
  filters,
  onFilterChange,
  onAddTransaction,
  onEditTransaction
}) {
  const [draft, setDraft] = useState(defaultDraft);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (!editingId) {
      setDraft(defaultDraft);
    }
  }, [editingId]);

  function handleSubmit(event) {
    event.preventDefault();

    const payload = {
      ...draft,
      amount: Number(draft.amount)
    };

    if (editingId) {
      onEditTransaction(editingId, payload);
      setEditingId(null);
    } else {
      onAddTransaction(payload);
    }

    setDraft(defaultDraft);
  }

  function startEdit(transaction) {
    setEditingId(transaction.id);
    setDraft({
      id: transaction.id,
      date: transaction.date,
      description: transaction.description,
      amount: transaction.amount,
      category: transaction.category,
      type: transaction.type
    });
  }

  return (
    <section className="table-panel">
      <div className="transactions-topline">
        <span className="eyebrow">Transactions</span>
        <h2>Activity feed</h2>
        <p>Search, filter, and sort the full transaction list.</p>
      </div>

      <div className="transactions-toolbar">
        <label className="control-block">
          <span className="field-label">Search</span>
          <input
            type="text"
            value={filters.search}
            onChange={(event) => onFilterChange("search", event.target.value)}
            placeholder="Search category or description"
          />
        </label>

        <label className="control-block">
          <span className="field-label">Type</span>
          <select
            value={filters.type}
            onChange={(event) => onFilterChange("type", event.target.value)}
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label className="control-block">
          <span className="field-label">Category</span>
          <select
            value={filters.category}
            onChange={(event) => onFilterChange("category", event.target.value)}
          >
            <option value="all">All categories</option>
            <option value="Salary">Salary</option>
            <option value="Freelance">Freelance</option>
            <option value="Food">Food</option>
            <option value="Housing">Housing</option>
            <option value="Transport">Transport</option>
            <option value="Utilities">Utilities</option>
            <option value="Shopping">Shopping</option>
            <option value="Health">Health</option>
            <option value="Entertainment">Entertainment</option>
          </select>
        </label>

        <label className="control-block">
          <span className="field-label">Sort</span>
          <select
            value={filters.sort}
            onChange={(event) => onFilterChange("sort", event.target.value)}
          >
            <option value="date-desc">Newest first</option>
            <option value="date-asc">Oldest first</option>
            <option value="amount-desc">Amount high to low</option>
            <option value="amount-asc">Amount low to high</option>
          </select>
        </label>
      </div>

      {role === "admin" ? (
        <form className="transaction-form" onSubmit={handleSubmit}>
          <div className="transactions-topline">
            <h2>{editingId ? "Edit transaction" : "Add a transaction"}</h2>
            <p>
              Admin mode lets you create or update entries to demonstrate
              frontend-only role behavior.
            </p>
          </div>

          <div className="form-grid">
            <label className="field">
              <span className="field-label">Date</span>
              <input
                required
                type="date"
                value={draft.date}
                onChange={(event) => setDraft({ ...draft, date: event.target.value })}
              />
            </label>

            <label className="field">
              <span className="field-label">Amount</span>
              <input
                required
                min="0"
                step="0.01"
                type="number"
                value={draft.amount}
                onChange={(event) => setDraft({ ...draft, amount: event.target.value })}
              />
            </label>

            <label className="field">
              <span className="field-label">Category</span>
              <select
                value={draft.category}
                onChange={(event) => setDraft({ ...draft, category: event.target.value })}
              >
                <option value="Salary">Salary</option>
                <option value="Freelance">Freelance</option>
                <option value="Food">Food</option>
                <option value="Housing">Housing</option>
                <option value="Transport">Transport</option>
                <option value="Utilities">Utilities</option>
                <option value="Shopping">Shopping</option>
                <option value="Health">Health</option>
                <option value="Entertainment">Entertainment</option>
              </select>
            </label>

            <label className="field">
              <span className="field-label">Type</span>
              <select
                value={draft.type}
                onChange={(event) => setDraft({ ...draft, type: event.target.value })}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </label>

            <label className="field full">
              <span className="field-label">Description</span>
              <input
                required
                type="text"
                value={draft.description}
                onChange={(event) =>
                  setDraft({ ...draft, description: event.target.value })
                }
                placeholder="Short note for this transaction"
              />
            </label>
          </div>

          <button className="submit-button" type="submit">
            {editingId ? "Save transaction" : "Add transaction"}
          </button>
        </form>
      ) : (
        <div className="viewer-note">
          <strong>Viewer mode is active.</strong>
          <p className="micro-copy">
            You can search and analyze transactions here, but add and edit
            controls are hidden until the role switches to admin.
          </p>
        </div>
      )}

      <div className="table-shell">
        <div className="table-header">
          <span>Details</span>
          <span>Date</span>
          <span>Type</span>
          <span>Amount</span>
          <span>Action</span>
        </div>

        {transactions.length ? (
          transactions.map((transaction) => (
            <div className="transaction-row" key={transaction.id}>
              <div>
                <div className="transaction-category">{transaction.category}</div>
                <div className="transaction-meta">{transaction.description}</div>
              </div>
              <span>{formatDate(transaction.date)}</span>
              <span className={`type-badge ${transaction.type}`}>{transaction.type}</span>
              <strong className={`amount ${transaction.type}`}>
                {transaction.type === "expense" ? "-" : "+"}
                {formatCurrency(transaction.amount)}
              </strong>
              {role === "admin" ? (
                <button
                  className="action-button row-action"
                  onClick={() => startEdit(transaction)}
                  type="button"
                >
                  Edit
                </button>
              ) : (
                <span className="muted-text">Read only</span>
              )}
            </div>
          ))
        ) : (
          <div className="table-empty">
            <strong>No matching transactions</strong>
            <p>Try clearing filters or add a new transaction in admin mode.</p>
          </div>
        )}
      </div>
    </section>
  );
}
