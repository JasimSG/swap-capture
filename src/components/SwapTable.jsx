import {
  calculateDisplayNPV,
  calculateDurationYears,
  EUR_USD_RATE
} from '../utils/swap'

const money = (value, currency) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2
  }).format(value)

export default function SwapTable({ swaps, floatingRate, displayCurrency }) {
  return (
    <section className="card table-card">
      <div className="section-heading">
        <div>
          <span className="eyebrow">HISTORY</span>
          <h2>Last 5 swap requests</h2>
        </div>
        <span className="rate-note">
          FX: 1 EUR = {EUR_USD_RATE.toFixed(2)} USD
        </span>
      </div>

      {swaps.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">↕</div>
          <h3>No swaps captured yet</h3>
          <p>Create your first swap to see live P/L here.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Swap ID</th>
                <th>Direction</th>
                <th>Notional</th>
                <th>Currency</th>
                <th>Duration</th>
                <th>Fixed</th>
                <th>Floating</th>
                <th>Index</th>
                <th>P/L ({displayCurrency})</th>
              </tr>
            </thead>
            <tbody>
              {swaps.map((swap) => {
                const pnl = calculateDisplayNPV(swap, floatingRate, displayCurrency)
                const duration = calculateDurationYears(swap.startDate, swap.endDate)
                const state = pnl > 0 ? 'gain' : pnl < 0 ? 'loss' : 'neutral'

                return (
                  <tr key={swap.id} className={state}>
                    <td>
                      <strong>{swap.id}</strong>
                    </td>
                    <td>
                      <span className={`direction ${swap.direction === 'PAY_FIXED' ? 'pay' : 'receive'}`}>
                        {swap.direction === 'PAY_FIXED' ? 'Pay Fixed' : 'Receive Fixed'}
                      </span>
                    </td>
                    <td>{money(swap.notional, swap.currency)}</td>
                    <td>{swap.currency}</td>
                    <td>{duration.toFixed(2)} yrs</td>
                    <td>{(swap.fixedRate * 100).toFixed(2)}%</td>
                    <td>{(floatingRate * 100).toFixed(4)}%</td>
                    <td>{swap.floatingIndex}</td>
                    <td className="pnl-cell">
                      <span>{money(pnl, displayCurrency)}</span>
                      <small>{state === 'gain' ? 'Gain' : state === 'loss' ? 'Loss' : 'Neutral'}</small>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}