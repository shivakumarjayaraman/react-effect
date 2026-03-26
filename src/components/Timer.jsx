import { useState, useEffect } from 'react'

export default function Timer() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    // Only set up the interval when running = true
    if (!running) return

    const intervalId = setInterval(() => {
      // Functional update form — always uses the latest value
      // Important when updating state inside setInterval
      setSeconds(prev => prev + 1)
    }, 1000)

    // Cleanup — runs when:
    // 1. The component unmounts
    // 2. Before the effect re-runs (when 'running' changes)
    return () => {
      console.log('Clearing interval — cleanup called')
      clearInterval(intervalId)
    }
  }, [running])  // Re-run when 'running' changes

  const reset = () => {
    setRunning(false)
    setSeconds(0)
  }

  return (
    <div style={{ padding: '16px', background: '#f0f4ff', borderRadius: '8px' }}>
      <p style={{ fontSize: '32px', fontWeight: 'bold', margin: '0 0 12px 0' }}>
        {seconds}s
      </p>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button onClick={() => setRunning(true)}  disabled={running}>Start</button>
        <button onClick={() => setRunning(false)} disabled={!running}>Pause</button>
        <button onClick={reset}>Reset</button>
      </div>
      <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '8px' }}>
        Open DevTools console to see cleanup calls
      </p>
    </div>
  )
}
