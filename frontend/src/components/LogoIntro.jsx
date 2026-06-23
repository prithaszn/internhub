import { useEffect, useRef } from 'react'

export default function LogoIntro({ onComplete }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    // Phase 1: fade in after 200ms
    const t1 = setTimeout(() => {
      el.style.opacity = '1'
    }, 200)

    // Phase 2: fade out after 2200ms
    const t2 = setTimeout(() => {
      el.style.opacity = '0'
    }, 2200)

    // Phase 3: unmount after fade
    const t3 = setTimeout(() => {
      onComplete()
    }, 2900)

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: '#ffffff',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        opacity: 0,
        transition: 'opacity 0.6s ease',
      }}
    >
      {/* Soft background blobs */}
      <div style={{
        position: 'absolute', top: '20%', left: '25%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(79,70,229,0.07), transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '20%', right: '20%',
        width: 300, height: 300, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(8,145,178,0.06), transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Logo mark */}
      <div style={{
        width: 72, height: 72, borderRadius: 20,
        background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 20,
        boxShadow: '0 20px 60px rgba(79,70,229,0.25)',
        animation: 'ihPop 0.5s cubic-bezier(0.34,1.56,0.64,1) both',
        animationDelay: '0.1s',
      }}>
        <span style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 800, fontSize: 26, color: '#ffffff', letterSpacing: '-0.5px',
        }}>IH</span>
      </div>

      {/* Wordmark */}
      <div style={{
        animation: 'ihFadeUp 0.5s ease both',
        animationDelay: '0.3s',
        textAlign: 'center',
      }}>
        <p style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 800, fontSize: 32, color: '#0f0f1a',
          letterSpacing: '-0.03em', lineHeight: 1,
        }}>
          Intern
          <span style={{
            background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>Hub</span>
        </p>
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 13, color: '#aaaacc', marginTop: 8, letterSpacing: '0.08em',
          textTransform: 'uppercase', fontWeight: 500,
        }}>
          Your career starts here
        </p>
      </div>

      {/* Animated dots loader */}
      <div style={{
        display: 'flex', gap: 7, marginTop: 48,
        animation: 'ihFadeUp 0.4s ease both',
        animationDelay: '0.6s',
      }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: 7, height: 7, borderRadius: '50%',
            background: i === 1 ? '#7C3AED' : '#4F46E5',
            animation: 'ihBounce 1s ease-in-out infinite',
            animationDelay: `${i * 0.18}s`,
            opacity: 0.7,
          }} />
        ))}
      </div>

      <style>{`
        @keyframes ihPop {
          from { opacity: 0; transform: scale(0.7); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes ihFadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes ihBounce {
          0%, 100% { transform: translateY(0); opacity: 0.5; }
          50%       { transform: translateY(-8px); opacity: 1; }
        }
      `}</style>
    </div>
  )
}