import { useState, useEffect } from 'react'
import { api } from '../services/api'

export default function Home() {
  const [status, setStatus] = useState<string>('loading...')

  useEffect(() => {
    api.get('/health')
      .then(res => setStatus(res.data.status))
      .catch(() => setStatus('error'))
  }, [])

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '48px 24px' }}>
      <h2 style={{
        fontFamily: "'Inter', sans-serif", fontSize: 24, fontWeight: 800,
        color: 'var(--text)', marginBottom: 16,
      }}>
        Home
      </h2>
      <p style={{ fontSize: 14, color: 'var(--text-dim)' }}>
        Backend status: <strong>{status}</strong>
      </p>
    </div>
  )
}
