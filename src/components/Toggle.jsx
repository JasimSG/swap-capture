export default function Toggle({ value, onChange }) {
  return (
    <div className="currency-toggle" role="group" aria-label="P/L display currency">
      <span>Display P/L</span>
      <button
        type="button"
        className={value === 'EUR' ? 'active' : ''}
        onClick={() => onChange('EUR')}
      >
        EUR
      </button>
      <button
        type="button"
        className={value === 'USD' ? 'active' : ''}
        onClick={() => onChange('USD')}
      >
        USD
      </button>
    </div>
  )
}