export const EUR_USD_RATE = 1.15

export const todayISO = () => {
  const now = new Date()
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

export const getFloatingIndexOptions = (currency) =>
  currency === 'EUR' ? ['ESTR', 'EURIBOR6M'] : ['SOFR']

export const calculateDurationYears = (startDate, endDate) => {
  if (!startDate || !endDate) return 0

  const start = new Date(`${startDate}T00:00:00`)
  const end = new Date(`${endDate}T00:00:00`)
  const days = (end - start) / (1000 * 60 * 60 * 24)

  return days > 0 ? days / 365 : 0
}

export const calculateNPV = (swap, floatingRate) => {
  const duration = calculateDurationYears(swap.startDate, swap.endDate)
  const rateDifference =
    swap.direction === 'PAY_FIXED'
      ? floatingRate - swap.fixedRate
      : swap.fixedRate - floatingRate

  return rateDifference * swap.notional * duration
}

export const convertCurrency = (amount, from, to) => {
  if (from === to) return amount
  if (from === 'EUR' && to === 'USD') return amount * EUR_USD_RATE
  if (from === 'USD' && to === 'EUR') return amount / EUR_USD_RATE
  return amount
}

export const calculateDisplayNPV = (swap, floatingRate, displayCurrency) => {
  const npv = calculateNPV(swap, floatingRate)
  return convertCurrency(npv, swap.currency, displayCurrency)
}

export const validateSwap = (form, today = todayISO()) => {
  const errors = {}

  if (!form.direction) errors.direction = 'Select a direction.'
  if (!['EUR', 'USD'].includes(form.currency)) errors.currency = 'Select a currency.'

  if (!Number.isFinite(Number(form.notional)) || Number(form.notional) < 0) {
    errors.notional = 'Notional must be zero or greater.'
  }

  if (!form.startDate) {
    errors.startDate = 'Start date is required.'
  } else if (form.startDate < today) {
    errors.startDate = 'Start date cannot be in the past.'
  }

  if (!form.endDate) {
    errors.endDate = 'End date is required.'
  } else if (form.startDate && form.endDate <= form.startDate) {
    errors.endDate = 'End date must be after start date.'
  }

  if (!Number.isFinite(Number(form.fixedRate)) ||
      Number(form.fixedRate) < 0 ||
      Number(form.fixedRate) > 10) {
    errors.fixedRate = 'Fixed rate must be between 0% and 10%.'
  }

  if (!getFloatingIndexOptions(form.currency).includes(form.floatingIndex)) {
    errors.floatingIndex = 'Select a valid floating index.'
  }

  return errors
}

export const isValidSwap = (form, today = todayISO()) =>
  Object.keys(validateSwap(form, today)).length === 0

export const createSwapId = () => {
  if (globalThis.crypto?.randomUUID) {
    return `SWP-${globalThis.crypto.randomUUID().slice(0, 8).toUpperCase()}`
  }
  return `SWP-${Date.now().toString(36).toUpperCase()}`
}