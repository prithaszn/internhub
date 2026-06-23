import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function StudentAuth() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '', university: '' })

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-24 relative z-10">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2 mb-8 text-white/50 hover:text-white transition-colors text-sm">
          ← Back to Home
        </Link>

        <div className="glass-strong rounded-3xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl bg-indigo-500/20">🎓</div>
            <div>
              <h1 className="font-display font-bold text-2xl text-white">Student Portal</h1>
              <p className="text-white/40 text-sm">Find your dream internship</p>
            </div>
          </div>

          <div className="flex glass rounded-2xl p-1 mb-8">
            {['login', 'signup'].map(m => (
              <button key={m} onClick={() => setMode(m)}
                className={`flex-1 py-2 rounded-xl font-display font-medium text-sm transition-all duration-300 ${mode === m ? 'bg-indigo-500 text-white' : 'text-white/50 hover:text-white'}`}>
                {m === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {mode === 'signup' && (
              <input name="name" placeholder="Full Name" value={form.name} onChange={handle}
                className="input-field w-full px-4 py-3 rounded-xl text-sm" />
            )}
            <input name="email" type="email" placeholder="University Email" value={form.email} onChange={handle}
              className="input-field w-full px-4 py-3 rounded-xl text-sm" />
            {mode === 'signup' && (
              <input name="university" placeholder="University / College" value={form.university} onChange={handle}
                className="input-field w-full px-4 py-3 rounded-xl text-sm" />
            )}
            <input name="password" type="password" placeholder="Password" value={form.password} onChange={handle}
              className="input-field w-full px-4 py-3 rounded-xl text-sm" />

            <button className="btn-primary w-full py-3 rounded-xl font-display font-semibold text-white text-sm relative z-10">
              {mode === 'login' ? 'Sign In to InternHub' : 'Create Student Account'}
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-white/5">
            <p className="text-center text-white/30 text-xs mb-4">or continue with</p>
            <button className="w-full glass py-3 rounded-xl font-display font-medium text-white/70 text-sm hover:text-white hover:bg-white/10 transition-all duration-300">
              🔵 Continue with Google
            </button>
          </div>

          <p className="text-center text-white/30 text-xs mt-6">
            Are you an organization?{' '}
            <Link to="/org/auth" className="text-cyan-400 hover:text-cyan-300 transition-colors">Sign up here →</Link>
          </p>
        </div>
      </div>
    </div>
  )
}