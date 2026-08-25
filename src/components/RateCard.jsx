export default function RateCard({ rate }) {
  return (
    <section className="rate-card" aria-live="polite">
      <div>
        <span className="eyebrow">LIVE FLOATING RATE</span>
        <h2>{(rate * 100).toFixed(4)}%</h2>
      </div>
      <div className="pulse-dot" aria-hidden="true" />
      <p>Updates every 3 seconds</p>
    </section>
  )
}