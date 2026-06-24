  import { Routes, Route } from 'react-router-dom'
  import { useState, useCallback } from 'react'
  import ParticleField from './components/ParticleField'
  import LogoIntro from './components/LogoIntro'
  import Home from './pages/Home'
  import StudentAuth from './pages/StudentAuth'
  import OrgAuth from './pages/OrgAuth'

  export default function App() {
    const [introDone, setIntroDone] = useState(false)
    const done = useCallback(() => setIntroDone(true), [])

    return (
      <>
        <ParticleField />
        {!introDone && <LogoIntro onComplete={done} />}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/student/auth" element={<StudentAuth />} />
          <Route path="/org/auth" element={<OrgAuth />} />
        </Routes>
      </>
    )
  }