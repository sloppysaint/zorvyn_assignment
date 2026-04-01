# Finance Activity Dashboard

A responsive financial activity dashboard built with Next.js and JavaScript. It provides summary cards, simple charts, a searchable transaction list, frontend-only role switching, and lightweight insights generated from local transaction data.

## Tech Stack

- Next.js
- JavaScript
- React Hooks for state management
- CSS for custom responsive styling
- Local storage for persistence
- Indian currency formatting (`INR`)

## Features

- Dashboard overview with balance, income, expense, and recent activity cards
- Time-based balance trend visualization
- Categorical spending breakdown visualization
- Transaction table with search, filtering, and sorting
- Simulated role-based UI:
  - `Viewer` can inspect data
  - `Admin` can add and edit transactions
- Insights panel for top category, monthly comparison, and spending observation
- Responsive layout for desktop and mobile
- Empty-state handling when filters return no data
- Theme toggle and sample data reset

## State Management Approach

The app uses a custom hook in `hooks/useFinanceDashboard.js` to centralize:

- transaction state
- selected role
- active filters
- derived summary metrics
- chart data
- generated insights

This keeps the UI components presentational while the dashboard logic stays in one place.

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```text
app/
  globals.css
  layout.jsx
  page.jsx
components/
  DashboardShell.jsx
  HeaderBar.jsx
  InsightsPanel.jsx
  SpendingBreakdown.jsx
  SummaryGrid.jsx
  TransactionsSection.jsx
  TrendChart.jsx
data/
  seedData.js
hooks/
  useFinanceDashboard.js
lib/
  formatters.js
```

## Notes

- Data is persisted in browser local storage.
- The role system is intentionally frontend-only for demonstration.
- The charts are custom CSS/HTML visualizations, so no chart library is required.
