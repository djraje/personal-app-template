import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)' }}>
        {/* Header */}
        <header style={{
          padding: '16px 24px',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <h1 style={{
            fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 800,
            letterSpacing: '-0.5px', color: 'var(--text)',
          }}>
            My App
          </h1>
          <nav style={{ display: 'flex', gap: 16 }}>
            <NavLink to="/" style={navStyle}>Home</NavLink>
            {/* Add more nav links here */}
          </nav>
        </header>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Add more routes here */}
        </Routes>
      </div>
    </BrowserRouter>
  )
}

const navStyle: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600,
  textTransform: 'uppercase', letterSpacing: '0.4px',
  color: 'var(--text-dim)', textDecoration: 'none',
}
