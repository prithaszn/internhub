import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

const STATS = [
  { value: '50K+', label: 'Active Students', accent: '#4F46E5' },
  { value: '2.4K+', label: 'Partner Companies', accent: '#0891B2' },
  { value: '18K+', label: 'Internships Placed', accent: '#7C3AED' },
  { value: '94%', label: 'Satisfaction Rate', accent: '#0891B2' },
]

const FEATURES_STUDENT = [
  { icon: '🎯', title: 'Smart Matching', desc: 'AI surfaces roles that genuinely fit your skills, location, and goals — not just keyword matches.' },
  { icon: '📋', title: 'One-Click Apply', desc: 'Your InternHub profile is your application. No re-entering data across dozens of portals.' },
  { icon: '📈', title: 'Skill Tracker', desc: 'Track your growth, collect endorsements from mentors, and build a portfolio that speaks for itself.' },
]

const FEATURES_ORG = [
  { icon: '🔍', title: 'Pre-vetted Talent', desc: 'Browse candidates from 500+ universities, filtered by role, skills, and availability.' },
  { icon: '⚡', title: 'Fast Hiring Pipeline', desc: 'Post a role and start reviewing applicants the same day. Hire in days, not months.' },
  { icon: '🤖', title: 'AI Screening', desc: 'Our AI shortlists the most relevant profiles so your team focuses only on the best fits.' },
]

const STEPS = [
  { n: '01', title: 'Create your profile', desc: 'Set up in 3 minutes. Add your skills, resume, and preferences.' },
  { n: '02', title: 'Get AI-matched', desc: 'Our engine surfaces roles that genuinely fit you — not just keyword matches.' },
  { n: '03', title: 'Apply with one click', desc: 'Your profile is your application. No re-entering the same data endlessly.' },
  { n: '04', title: 'Land the internship', desc: 'Track offers, negotiate, and accept — everything in one place.' },
]

function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.12 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, visible]
}

function Reveal({ children, delay = 0 }) {
  const [ref, visible] = useReveal()
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(32px)',
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
    }}>
      {children}
    </div>
  )
}

export default function Home() {
  return (
    <div style={{ position: 'relative', zIndex: 10, background: '#ffffff', minHeight: '100vh' }}>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '140px 32px 80px', textAlign: 'center', position: 'relative',
        background: 'linear-gradient(180deg, #F5F5FF 0%, #ffffff 100%)',
      }}>
        {/* Soft blobs */}
        <div style={{
          position: 'absolute', top: '10%', left: '10%', width: 480, height: 480,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(79,70,229,0.08), transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '15%', right: '8%', width: 380, height: 380,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(8,145,178,0.07), transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative' }}>
          <div className="pill-indigo" style={{ marginBottom: 32 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4F46E5', display: 'inline-block' }} />
            AI-powered internship matching — now live
          </div>

          {/* ── NEW TAGLINE ── */}
          <h1 className="font-display" style={{
            fontSize: 'clamp(2.6rem, 5.5vw, 4.8rem)', fontWeight: 800,
            lineHeight: 1.1, color: '#0f0f1a', marginBottom: 28, letterSpacing: '-0.02em',
          }}>
            Connecting{' '}
            <span style={{ position: 'relative', display: 'inline-block' }}>
              <span className="text-gradient-indigo">potential</span>
              {/* underline arc */}
              <svg viewBox="0 0 180 10" style={{
                position: 'absolute', bottom: -6, left: 0, width: '100%', height: 10, overflow: 'visible',
              }}>
                <path d="M 0 7 Q 90 0 180 7"
                  fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
              </svg>
            </span>
            <br />
            with{' '}
            <span style={{ position: 'relative', display: 'inline-block' }}>
              <span className="text-gradient-teal">possibility</span>
              {/* underline arc */}
              <svg viewBox="0 0 200 10" style={{
                position: 'absolute', bottom: -6, left: 0, width: '100%', height: 10, overflow: 'visible',
              }}>
                <path d="M 0 7 Q 100 0 200 7"
                  fill="none" stroke="#0891B2" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
              </svg>
            </span>
            .
          </h1>

          <p style={{
            fontSize: 18, color: '#666688', lineHeight: 1.75,
            maxWidth: 560, margin: '0 auto 48px', fontWeight: 400,
          }}>
            InternHub connects ambitious students with world-class organizations.
            AI-matched opportunities, seamless applications, career-defining experiences.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/student/auth" className="btn-primary">Find Internships</Link>
            <Link to="/org/auth" className="btn-secondary">Post a Role</Link>
          </div>

          <p style={{ marginTop: 24, fontSize: 13, color: '#aaaacc' }}>
            Free for students · No credit card required
          </p>
        </div>

        {/* Scroll hint */}
        <div style={{
          position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: 0.35,
        }}>
          <p style={{ fontSize: 11, color: '#888', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Scroll</p>
          <div style={{ width: 1, height: 36, background: 'linear-gradient(to bottom, #4F46E5, transparent)' }} />
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ padding: '80px 32px', background: '#ffffff' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="card-light" style={{ padding: '32px 24px', textAlign: 'center' }}>
                <p className="font-display" style={{ fontSize: 36, fontWeight: 800, color: s.accent, marginBottom: 6 }}>{s.value}</p>
                <p style={{ fontSize: 13, color: '#888899', fontWeight: 500 }}>{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── FOR STUDENTS ── */}
      <section id="features" style={{ padding: '100px 32px', background: '#F8F8FF' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 64 }}>
              <span className="pill-indigo" style={{ marginBottom: 16 }}>For Students</span>
              <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, color: '#0f0f1a', marginTop: 16 }}>
                Launch your career <span className="text-gradient-indigo">faster</span>
              </h2>
              <p style={{ fontSize: 16, color: '#666688', marginTop: 16, maxWidth: 500, margin: '16px auto 0' }}>
                Everything you need to go from first application to first offer.
              </p>
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginBottom: 48 }}>
            {FEATURES_STUDENT.map((f, i) => (
              <Reveal key={f.title} delay={i * 100}>
                <div className="card-tinted" style={{ padding: '36px 28px', height: '100%' }}>
                  <div style={{ fontSize: 36, marginBottom: 20 }}>{f.icon}</div>
                  <h3 className="font-display" style={{ fontSize: 20, fontWeight: 700, color: '#1a1a2e', marginBottom: 12 }}>{f.title}</h3>
                  <p style={{ fontSize: 15, color: '#666688', lineHeight: 1.7 }}>{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={350}>
            <div style={{ textAlign: 'center' }}>
              <Link to="/student/auth" className="btn-primary">Get started as a student →</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOR ORGS ── */}
      <section style={{ padding: '100px 32px', background: '#ffffff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 64 }}>
              <span className="pill-teal" style={{ marginBottom: 16 }}>For Organizations</span>
              <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, color: '#0f0f1a', marginTop: 16 }}>
                Hire top talent <span className="text-gradient-teal">at scale</span>
              </h2>
              <p style={{ fontSize: 16, color: '#666688', marginTop: 16, maxWidth: 500, margin: '16px auto 0' }}>
                Stop wading through irrelevant applications. Let AI do the heavy lifting.
              </p>
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginBottom: 48 }}>
            {FEATURES_ORG.map((f, i) => (
              <Reveal key={f.title} delay={i * 100}>
                <div className="card-light" style={{
                  padding: '36px 28px', height: '100%',
                  borderColor: 'rgba(8,145,178,0.15)', background: '#FAFEFF',
                }}>
                  <div style={{ fontSize: 36, marginBottom: 20 }}>{f.icon}</div>
                  <h3 className="font-display" style={{ fontSize: 20, fontWeight: 700, color: '#1a1a2e', marginBottom: 12 }}>{f.title}</h3>
                  <p style={{ fontSize: 15, color: '#666688', lineHeight: 1.7 }}>{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={350}>
            <div style={{ textAlign: 'center' }}>
              <Link to="/org/auth" className="btn-teal">Post your first role →</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" style={{ padding: '100px 32px', background: '#F8F8FF' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 72 }}>
              <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, color: '#0f0f1a' }}>
                From <span className="text-gradient-indigo">sign-up</span> to <span className="text-gradient-indigo">hired</span>
              </h2>
            </div>
          </Reveal>

          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute', left: 22, top: 0, bottom: 0, width: 1,
              background: 'linear-gradient(to bottom, #4F46E5, rgba(79,70,229,0.05))',
            }} />
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 120}>
                <div style={{ display: 'flex', gap: 28, marginBottom: 48, paddingLeft: 4 }}>
                  <div style={{
                    flexShrink: 0, width: 44, height: 44, borderRadius: 12,
                    background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: '1px solid rgba(79,70,229,0.15)',
                  }}>
                    <span className="font-display" style={{ fontSize: 13, fontWeight: 700, color: '#4F46E5' }}>{step.n}</span>
                  </div>
                  <div style={{ paddingTop: 10 }}>
                    <h3 className="font-display" style={{ fontSize: 18, fontWeight: 700, color: '#1a1a2e', marginBottom: 8 }}>{step.title}</h3>
                    <p style={{ fontSize: 15, color: '#666688', lineHeight: 1.7 }}>{step.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '100px 32px', background: '#ffffff' }}>
        <Reveal>
          <div style={{
            maxWidth: 740, margin: '0 auto', textAlign: 'center',
            background: 'linear-gradient(135deg, #F0F0FF 0%, #E8F8FC 100%)',
            borderRadius: 28, padding: '80px 48px',
            border: '1px solid rgba(79,70,229,0.1)',
          }}>
            <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 800, color: '#0f0f1a', marginBottom: 16 }}>
              Ready for your <span className="text-gradient-indigo">breakthrough?</span>
            </h2>
            <p style={{ fontSize: 16, color: '#666688', marginBottom: 40, maxWidth: 460, margin: '0 auto 40px' }}>
              Join 50,000+ students already using InternHub to land roles they love.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/student/auth" className="btn-primary">Join as a Student</Link>
              <Link to="/org/auth" className="btn-teal-outline">Register Organization</Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: '1px solid rgba(0,0,0,0.06)', padding: '36px 32px', background: '#ffffff' }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)', color: '#fff',
              fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 11,
            }}>IH</div>
            <span className="font-display" style={{ fontSize: 14, color: '#888899', fontWeight: 500 }}>InternHub © 2025</span>
          </div>
          <p style={{ fontSize: 13, color: '#aaaacc' }}>Built for the next generation of professionals.</p>
        </div>
      </footer>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}