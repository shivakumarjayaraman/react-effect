// npm install && npm run dev

import Timer from './components/Timer'
import WindowSize from './components/WindowSize'
import DataLoader from './components/DataLoader'

export default function App() {
  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', padding: '24px', fontFamily: 'sans-serif' }}>
      <h1>React - useEffect</h1>

      <section style={{ marginBottom: '32px' }}>
        <h2>Timer (setInterval + cleanup)</h2>
        <Timer />
      </section>

      <section style={{ marginBottom: '32px' }}>
        <h2>Window Size (event listener + cleanup)</h2>
        <WindowSize />
      </section>

      <section>
        <h2>Data Loader (simulated fetch with loading/error states)</h2>
        <DataLoader />
      </section>
    </div>
  )
}
