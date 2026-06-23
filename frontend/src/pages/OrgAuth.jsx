import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function OrgAuth() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ company: '', email: '', password: '', size: '' })

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-24 relative z-10">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2 mb-8 text-white/50 hover:text-white transition-colors text-sm">
          ← Back to Home
        </Link>

        <div className="rounded-3xl p-8"
          style={{ background: 'rgba(6,182,212,0.05)', border: '1px solid rgba(6,182,212,0.2)', backdropFilter: 'blur(30px)' }}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: 'rgba(6,182,212,0.2)' }}>🏢</div>
            <div>
              <h1 className="font-display font-bold text-2xl text-white">Organization Portal</h1>
              <p className="text-white/40 text-sm">Hire the next generation of talent</p>
            </div>
          </div>

          <div className="flex rounded-2xl p-1 mb-8" style={{ background: 'rgba(255,255,255,0.05)' }}>
            {['login', 'signup'].map(m => (
              <button key={m} onClick={() => setMode(m)}
                className={`flex-1 py-2 rounded-xl font-display font-medium text-sm transition-all duration-300 ${mode === m ? 'text-white' : 'text-white/50 hover:text-white'}`}
                style={mode === m ? { background: 'rgba(6,182,212,0.6)' } : {}}>
                {m === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {mode === 'signup' && (
              <input name="company" placeholder="Company / Organization Name" value={form.company} onChange={handle}
                className="input-field w-full px-4 py-3 rounded-xl text-sm" />
            )}
            <input name="email" type="email" placeholder="Work Email" value={form.email} onChange={handle}
              className="input-field w-full px-4 py-3 rounded-xl text-sm" />
            {mode === 'signup' && (
              <select name="size" value={form.size} onChange={handle}
                className="input-field w-full px-4 py-3 rounded-xl text-sm appearance-none">
                <option value="" disabled>Company Size</option>
                {['1–10', '11–50', '51–200', '201–1000', '1000+'].map(s => (
                  <option key={s} value={s}>{s} employees</option>
                ))}
              </select>
            )}
            <input name="password" type="password" placeholder="Password" value={form.password} onChange={handle}
              className="input-field w-full px-4 py-3 rounded-xl text-sm" />

            <button className="w-full py-3 rounded-xl font-display font-semibold text-white text-sm transition-all duration-300 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #06B6D4, #0891B2)', boxShadow: '0 10px 40px rgba(6,182,212,0.3)' }}>
              {mode === 'login' ? 'Sign In to Dashboard' : 'Register Organization'}
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-white/5">
            <p className="text-center text-white/30 text-xs mb-4">or continue with</p>
            <button className="w-full py-3 rounded-xl font-display font-medium text-white/70 text-sm hover:text-white transition-all duration-300"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
              🔵 Continue with Google Workspace
            </button>
          </div>

          <p className="text-center text-white/30 text-xs mt-6">
            Are you a student?{' '}
            <Link to="/student/auth" className="text-indigo-400 hover:text-indigo-300 transition-colors">Sign up here →</Link>
          </p>
        </div>
      </div>
    </div>
  )
}