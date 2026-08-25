import {
  calculateDurationYears,
  calculateNPV,
  convertCurrency,
  validateSwap
} from './swap'

describe('swap calculations', () => {
  const swap = {
    direction: 'PAY_FIXED',
    notional: 1_000_000,
    currency: 'EUR',
    startDate: '2026-08-25',
    endDate: '2027-08-25',
    fixedRate: 0.02,
    floatingIndex: 'ESTR'
  }

  it('calculates duration in years', () => {
    expect(calculateDurationYears('2026-08-25', '2027-08-25')).toBeCloseTo(1)
  })

  it('calculates positive NPV for Pay Fixed when floating is higher', () => {
    expect(calculateNPV(swap, 0.03)).toBeCloseTo(10_000)
  })

  it('calculates Receive Fixed with the reverse sign', () => {
    expect(
      calculateNPV({ ...swap, direction: 'RECEIVE_FIXED' }, 0.03)
    ).toBeCloseTo(-10_000)
  })

  it('converts EUR to USD using the required FX rate', () => {
    expect(convertCurrency(100, 'EUR', 'USD')).toBeCloseTo(115)
  })

  it('converts USD to EUR using the required FX rate', () => {
    expect(convertCurrency(115, 'USD', 'EUR')).toBeCloseTo(100)
  })

  it('rejects a start date in the past', () => {
    const errors = validateSwap(
      { ...swap, startDate: '2026-08-24' },
      '2026-08-25'
    )
    expect(errors.startDate).toBeTruthy()
  })

  it('rejects an end date that is not after the start date', () => {
    const errors = validateSwap(
      { ...swap, endDate: '2026-08-25' },
      '2026-08-25'
    )
    expect(errors.endDate).toBeTruthy()
  })

  it('rejects a fixed rate outside 0-10%', () => {
    const errors = validateSwap(
      { ...swap, fixedRate: 0.11 },
      '2026-08-25'
    )
    expect(errors.fixedRate).toBeTruthy()
  })
})