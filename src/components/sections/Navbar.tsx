import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Phone, Menu, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

const navLinks = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Doctores', href: '#doctores' },
  { label: 'Testimonios', href: '#testimonios' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const navBg = useTransform(scrollY, [0, 80], ['rgba(255,255,255,0)', 'rgba(255,255,255,0.95)'])
  const navShadow = useTransform(scrollY, [0, 80], ['none', '0 4px 30px rgba(0,0,0,0.06)'])

  useEffect(() => {
    return scrollY.on('change', (v) => setScrolled(v > 50))
  }, [scrollY])

  const scrollTo = (href: string) => {
    setIsOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        style={{ backgroundColor: navBg, boxShadow: navShadow }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-18 flex items-center justify-between py-4">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2.5 cursor-pointer"
            onClick={() => scrollTo('#hero')}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-600 to-sky-400 flex items-center justify-center shadow-lg shadow-sky-500/30">
              <svg width="20" height="20" viewBox="0 0 48 48" fill="none">
                <path
                  d="M24 4C18 4 12 8 12 14C12 18 10 22 9 26C8 30 8 36 12 38C15 39.5 17 37 18 34C19 31 20 28 24 28C28 28 29 31 30 34C31 37 33 39.5 36 38C40 36 40 30 39 26C38 22 36 18 36 14C36 8 30 4 24 4Z"
                  fill="white"
                  opacity="0.9"
                />
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">DentaLux</span>
              <div className="text-[10px] text-sky-500 tracking-widest uppercase font-medium -mt-0.5">Dental Premium</div>
            </div>
          </motion.div>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <motion.button
                key={link.label}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07 }}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-sky-500 rounded-full transition-all duration-300 group-hover:w-full" />
              </motion.button>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="hidden lg:flex items-center gap-3"
          >
            <a href="tel:+50212345678" className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-sky-600 transition-colors">
              <Phone size={15} />
              <span className="font-medium">+502 1234-5678</span>
            </a>
            <Button size="sm" onClick={() => scrollTo('#cita')}>
              Agenda tu Cita
            </Button>
          </motion.div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl text-slate-700 hover:bg-sky-50 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[72px] left-4 right-4 z-40 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-sky-100/50 border border-sky-100 p-6"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="text-left text-base font-medium text-slate-700 hover:text-sky-600 py-1 transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-4 border-t border-slate-100">
                <Button className="w-full" onClick={() => scrollTo('#cita')}>
                  Agenda tu Cita
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
