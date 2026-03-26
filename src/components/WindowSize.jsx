import { useState, useEffect } from 'react'

export default function WindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    // Handler to call on window resize
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    // Add event listener when component mounts
    window.addEventListener('resize', handleResize)
    console.log('WindowSize: event listener attached')

    // Cleanup — remove event listener when component unmounts
    // Without this, the handler would keep running even after
    // the component is removed from the DOM (memory leak!)
    return () => {
      window.removeEventListener('resize', handleResize)
      console.log('WindowSize: event listener removed')
    }
  }, [])  // Empty array — only attach/detach on mount/unmount

  const isMobile = windowSize.width < 768

  return (
    <div style={{ padding: '16px', background: '#f0fdf4', borderRadius: '8px' }}>
      <p>Width: <strong>{windowSize.width}px</strong></p>
      <p>Height: <strong>{windowSize.height}px</strong></p>
      <p>
        Device:{' '}
        <strong style={{ color: isMobile ? '#16a34a' : '#1e40af' }}>
          {isMobile ? 'Mobile' : 'Desktop'}
        </strong>
      </p>
      <p style={{ fontSize: '12px', color: '#6b7280' }}>
        Resize the window to see this update
      </p>
    </div>
  )
}
