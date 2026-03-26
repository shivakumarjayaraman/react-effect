import { useState, useEffect } from 'react'

// Simulated products — same shape as the Spring backend
const MOCK_PRODUCTS = [
  { id: 1, name: 'Laptop Pro',    price: 999.99, stockQuantity: 5  },
  { id: 2, name: 'Wireless Mouse', price: 29.99,  stockQuantity: 0  },
  { id: 3, name: 'Monitor 27"',   price: 399.99, stockQuantity: 3  },
  { id: 4, name: 'Keyboard',      price: 79.99,  stockQuantity: 12 },
]

// Simulates a slow network request — returns a Promise
function simulateFetch(shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Network error: Could not fetch products'))
      } else {
        resolve(MOCK_PRODUCTS)
      }
    }, 1500)  // 1.5 second delay
  })
}

export default function DataLoader() {
  const [products, setProducts] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)
  const [simulateError, setSimulateError] = useState(false)

  useEffect(() => {
    // Track if the component is still mounted
    // Prevents "setState on unmounted component" warning
    let cancelled = false

    setLoading(true)
    setError(null)

    async function load() {
      try {
        const data = await simulateFetch(simulateError)
        if (!cancelled) {
          setProducts(data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    load()

    // Cleanup — if the component unmounts or effect re-runs before
    // the fetch completes, we cancel the state updates
    return () => {
      cancelled = true
    }
  }, [simulateError])  // Re-fetch when simulateError changes

  return (
    <div style={{ padding: '16px', background: '#fafafa', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={simulateError}
            onChange={e => setSimulateError(e.target.checked)}
          />
          Simulate network error
        </label>
      </div>

      {loading && (
        <p style={{ color: '#6b7280' }}>⏳ Loading products...</p>
      )}

      {error && (
        <p style={{ color: '#dc2626' }}>❌ {error}</p>
      )}

      {!loading && !error && (
        <>
          <p style={{ color: '#16a34a', marginBottom: '8px' }}>
            ✓ Loaded {products.length} products
          </p>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {products.map(product => (
              <li key={product.id} style={{ padding: '6px 0', borderBottom: '1px solid #f3f4f6' }}>
                <strong>{product.name}</strong>
                <span style={{ marginLeft: '8px', color: '#1e40af' }}>${product.price}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
