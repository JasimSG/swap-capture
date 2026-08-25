# TODO / Time-boxed improvements

- [ ] Add more detailed inline validation and numeric formatting.
- [ ] Persist swap history to localStorage so a browser refresh does not clear captured swaps.
- [ ] Add keyboard shortcuts for opening the swap form and submitting a valid swap.
- [ ] Add stronger boundary tests for leap years, same-day dates and zero notional.
- [ ] Add component-level tests for the form and table.
- [ ] Add a deterministic clock/random-rate service so market-rate simulation is easier to test.
- [ ] Add an error boundary and user-facing fallback state.
- [ ] Add CI for lint, test and production build.
- [ ] Consider replacing the simulated floating rate with a real market-data API.
- [ ] Add an API/backend if swap history must be shared across users or devices.
