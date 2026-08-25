# Roadmap / First Backlog

## 1. Market data integration
Replace the simulated floating rate with a real market-data service and display source, timestamp and connection status.

## 2. Persistence
Store swaps in a backend database with an API, authentication and audit history.

## 3. Trade lifecycle
Add statuses such as Draft, Captured, Confirmed, Cancelled and Matured.

## 4. Better P/L analytics
Add P/L charts, daily P/L history, rate-change sensitivity and portfolio-level totals.

## 5. Currency and valuation
Support more FX pairs, configurable FX rates, valuation date and more formal discounting conventions.

## 6. Operational controls
Add role-based access, audit trail, structured logging, monitoring and CI/CD.

## 7. Scaling the frontend
If multiple pages/features begin sharing swap state extensively, migrate the relevant domain state to Redux Toolkit or another centralized state solution.
