# Swap Capture — React

A single-page React implementation of the provided technical test.

## Why Redux is not used

Redux Toolkit is **not necessary** for this version. The application has one page and a small, local state graph:

- `App` owns the live floating rate, last five swaps and global P/L currency toggle.
- `SwapForm` owns its form fields and validation state using `useReducer`.
- `SwapTable` receives immutable swap data and calculates the live P/L from props.

Adding Redux would introduce global-store boilerplate without solving a real state-sharing problem. If this grows into multiple pages, server synchronization, user preferences, or many independent consumers of swap state, Redux Toolkit would become a reasonable next step.

## Features implemented

- Initial floating rate of 2%.
- Floating rate changes every 3 seconds by a random amount between -0.05% and +0.05%.
- Swap form:
  - Pay Fixed / Receive Fixed
  - Notional
  - EUR / USD
  - Start date
  - End date
  - Fixed rate 0%–10%
  - EUR: ESTR / EURIBOR6M
  - USD: SOFR
- Validation:
  - No negative notional
  - No negative fixed rate
  - Fixed rate max 10%
  - Start date cannot be in the past
  - End date must be after start date
  - Create button remains disabled until valid
- Last five swaps only.
- Unique generated swap ID.
- Duration calculated as `(End Date - Start Date) / 365`.
- Live NPV / gain / loss:
  - Pay Fixed: `(Floating - Fixed) × Notional × Duration`
  - Receive Fixed: `(Fixed - Floating) × Notional × Duration`
- EUR/USD conversion at 1 EUR = 1.15 USD.
- Global EUR/USD P/L display toggle.
- Green gain, red loss, neutral no-color row highlighting.
- Unit tests for core validation and calculation logic.

## Run

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Test

```bash
npm test
```

## Production build

```bash
npm run build
```

## Assumptions

1. The technical test's “-0.05% to +0.05%” floating-rate movement is interpreted as a percentage-point movement. Example: 2.00% can move to a value between 1.95% and 2.05%.
2. Duration uses a simple 365-day year, as requested by the test.
3. P/L is recalculated live from the current floating rate, so the table's gain/loss color can change as the market rate moves.
4. The global toggle means the P/L column is displayed in EUR or USD. The underlying swap notional remains in its original currency.
5. For a EUR swap, both ESTR and EURIBOR6M are available. For USD, SOFR is fixed as the only option.
