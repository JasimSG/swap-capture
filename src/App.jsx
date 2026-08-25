import { useEffect, useMemo, useState } from 'react'
import RateCard from './components/RateCard'
import SwapForm from './components/SwapForm'
import SwapTable from './components/SwapTable'
import Toggle from './components/Toggle'
import { createSwapId, todayISO } from './utils/swap'

const INITIAL_FLOATING_RATE = 0.02

export default function App() {
  const [floatingRate, setFloatingRate] = useState(INITIAL_FLOATING_RATE)
  const [swaps, setSwaps] = useState([])
  const [displayCurrency, setDisplayCurrency] = useState('EUR')

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const randomChange = Math.random() * 0.001 - 0.0005
      setFloatingRate((current) => Math.max(0, current + randomChange))
    }, 3000)

    return () => window.clearInterval(intervalId)
  }, [])

  const today = useMemo(() => todayISO(), [])

  const createSwap = (form) => {
    const swap = {
      ...form,
      id: createSwapId(),
      createdAt: new Date().toISOString()
    }

    setSwaps((current) => [swap, ...current].slice(0, 5))
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">S</div>
          <div>
            <strong>Swap Capture</strong>
            <span>Real-time P/L monitor</span>
          </div>
        </div>
        <Toggle value={displayCurrency} onChange={setDisplayCurrency} />
      </header>

      <div className="content">
        <section className="hero">
          <div>
            <span className="eyebrow">TREASURY DESK</span>
            <h1>Capture and monitor swaps</h1>
          </div>
          <RateCard rate={floatingRate} />
        </section>

        <SwapForm onCreate={createSwap} today={today} />
        <SwapTable
          swaps={swaps}
          floatingRate={floatingRate}
          displayCurrency={displayCurrency}
        />

        <footer>

        </footer>
      </div>
    </main>
  )
}