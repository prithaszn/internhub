import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-400 ${scrolled ? 'nav-glass' : 'bg-transparent'}`}
      style={{ padding: scrolled ? '12px 0' : '20px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 13
          }}>IH</div>
          <span className="font-display" style={{ fontWeight: 700, fontSize: 18, color: '#1a1a2e' }}>
            Intern<span className="text-gradient-indigo">Hub</span>
          </span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
          {['Features', 'How It Works', 'Success Stories'].map(item => (
            <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              style={{ color: '#555577', fontSize: 14, fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseOver={e => e.target.style.color = '#4F46E5'}
              onMouseOut={e => e.target.style.color = '#555577'}>
              {item}
            </a>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link to="/student/auth" className="btn-secondary" style={{ padding: '10px 20px', fontSize: 14 }}>
            Student Login
          </Link>
          <Link to="/org/auth" className="btn-primary" style={{ padding: '10px 20px', fontSize: 14 }}>
            For Organizations
          </Link>
        </div>
      </div>
    </nav>
  )
}