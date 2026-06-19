import { useState } from 'react'
import './index.css'
import { useLenis } from '@/hooks/useLenis'
import { Preloader } from '@/components/sections/Preloader'
import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { Servicios } from '@/components/sections/Servicios'
import { Nosotros } from '@/components/sections/Nosotros'
import { Doctores } from '@/components/sections/Doctores'
import { Beneficios } from '@/components/sections/Beneficios'
import { Testimonios } from '@/components/sections/Testimonios'
import { Cita } from '@/components/sections/Cita'
import { Footer } from '@/components/sections/Footer'

function App() {
  const [loaded, setLoaded] = useState(false)
  useLenis()

  return (
    <>
      <Preloader onComplete={() => setLoaded(true)} />
      {loaded && (
        <div className="min-h-screen">
          <Navbar />
          <main>
            <Hero />
            <Servicios />
            <Nosotros />
            <Doctores />
            <Beneficios />
            <Testimonios />
            <Cita />
          </main>
          <Footer />
        </div>
      )}
    </>
  )
}

export default App
