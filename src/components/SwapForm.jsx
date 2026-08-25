import { useEffect, useMemo, useReducer } from 'react'
import { getFloatingIndexOptions, isValidSwap, todayISO, validateSwap } from '../utils/swap'

const initialForm = {
  direction: 'PAY_FIXED',
  notional: '',
  currency: 'EUR',
  startDate: todayISO(),
  endDate: '',
  fixedRate: '',
  floatingIndex: 'ESTR'
}

function reducer(state, action) {
  switch (action.type) {
    case 'field':
      return { ...state, [action.name]: action.value }
    case 'currency':
      return {
        ...state,
        currency: action.value,
        floatingIndex: action.value === 'EUR' ? 'ESTR' : 'SOFR'
      }
    case 'reset':
      return { ...initialForm, startDate: todayISO() }
    default:
      return state
  }
}

export default function SwapForm({ onCreate, today }) {
  const [form, dispatch] = useReducer(reducer, initialForm)

  const errors = useMemo(() => validateSwap(form, today), [form, today])
  const valid = isValidSwap(form, today)
  const floatingIndexes = getFloatingIndexOptions(form.currency)

  useEffect(() => {
    if (!floatingIndexes.includes(form.floatingIndex)) {
      dispatch({ type: 'field', name: 'floatingIndex', value: floatingIndexes[0] })
    }
  }, [floatingIndexes, form.floatingIndex])

  const update = (name, value) => dispatch({ type: 'field', name, value })

  const submit = (event) => {
    event.preventDefault()
    if (!valid) return

    onCreate({
      ...form,
      notional: Number(form.notional),
      fixedRate: Number(form.fixedRate) / 100
    })
    dispatch({ type: 'reset' })
  }

  return (
    <form className="card form-card" onSubmit={submit} noValidate>
      <div className="section-heading">
        <div>
          <span className="eyebrow">TRADE CAPTURE</span>
          <h2>Create a swap</h2>
        </div>
        <span className="status-chip">Validation enabled</span>
      </div>

      <div className="form-grid">
        <div className="field field-wide">
          <label>Direction</label>
          <div className="segmented">
            <label className={form.direction === 'PAY_FIXED' ? 'selected' : ''}>
              <input
                type="radio"
                name="direction"
                value="PAY_FIXED"
                checked={form.direction === 'PAY_FIXED'}
                onChange={(e) => update('direction', e.target.value)}
              />
              Pay Fixed
            </label>
            <label className={form.direction === 'RECEIVE_FIXED' ? 'selected' : ''}>
              <input
                type="radio"
                name="direction"
                value="RECEIVE_FIXED"
                checked={form.direction === 'RECEIVE_FIXED'}
                onChange={(e) => update('direction', e.target.value)}
              />
              Receive Fixed
            </label>
          </div>
          {errors.direction && <span className="error">{errors.direction}</span>}
        </div>

        <div className="field">
          <label htmlFor="notional">Notional</label>
          <input
            id="notional"
            type="number"
            min="0"
            step="1000"
            value={form.notional}
            onChange={(e) => update('notional', e.target.value)}
            placeholder="e.g. 1000000"
          />
          {errors.notional && <span className="error">{errors.notional}</span>}
        </div>

        <div className="field">
          <label htmlFor="currency">Currency</label>
          <select
            id="currency"
            value={form.currency}
            onChange={(e) => dispatch({ type: 'currency', value: e.target.value })}
          >
            <option value="EUR">EUR</option>
            <option value="USD">USD</option>
          </select>
          {errors.currency && <span className="error">{errors.currency}</span>}
        </div>

        <div className="field">
          <label htmlFor="startDate">Start Date</label>
          <input
            id="startDate"
            type="date"
            min={today}
            value={form.startDate}
            onChange={(e) => update('startDate', e.target.value)}
          />
          {errors.startDate && <span className="error">{errors.startDate}</span>}
        </div>

        <div className="field">
          <label htmlFor="endDate">End Date</label>
          <input
            id="endDate"
            type="date"
            min={form.startDate || today}
            value={form.endDate}
            onChange={(e) => update('endDate', e.target.value)}
          />
          {errors.endDate && <span className="error">{errors.endDate}</span>}
        </div>

        <div className="field">
          <label htmlFor="fixedRate">Fixed Rate (%)</label>
          <input
            id="fixedRate"
            type="number"
            min="0"
            max="10"
            step="0.01"
            value={form.fixedRate}
            onChange={(e) => update('fixedRate', e.target.value)}
            placeholder="0.00 - 10.00"
          />
          {errors.fixedRate && <span className="error">{errors.fixedRate}</span>}
        </div>

        <div className="field">
          <label htmlFor="floatingIndex">Floating Index</label>
          <select
            id="floatingIndex"
            value={form.floatingIndex}
            onChange={(e) => update('floatingIndex', e.target.value)}
          >
            {floatingIndexes.map((index) => (
              <option key={index} value={index}>{index}</option>
            ))}
          </select>
          {errors.floatingIndex && <span className="error">{errors.floatingIndex}</span>}
        </div>
      </div>

      <div className="form-footer">
        <p className="hint">
          All fields must be valid before the swap can be captured.
        </p>
        <button className="primary-button" type="submit" disabled={!valid}>
          Create Swap
        </button>
      </div>
    </form>
  )
}