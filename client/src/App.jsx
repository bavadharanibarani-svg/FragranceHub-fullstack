import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...')

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((response) => response.json())
      .then((data) => {
        setApiStatus(data.message)
      })
      .catch(() => {
        setApiStatus('API Disconnected')
      })
  }, [])

  return (
    <div>
      <nav>
        <h2>FragranceHub</h2>

        <div>
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a href="/cart">Cart</a>
        </div>

        <span className="api-status">{apiStatus}</span>
      </nav>

      <main>
        <h1>Welcome to FragranceHub!</h1>
        <p>Discover Your Signature Scent.</p>
      </main>
    </div>
  )
}

export default App