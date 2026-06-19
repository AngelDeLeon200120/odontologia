import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { PhotoGallery } from '@/components/ui/gallery'

const TESTIMONIALS = [
  {
    name: 'Andrea López',
    role: 'Diseñadora Gráfica',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&q=80',
    rating: 5,
    text: 'DentaLux transformó completamente mi sonrisa. Las carillas de porcelana quedaron perfectas y el proceso fue mucho más cómodo de lo que esperaba. El equipo es increíblemente profesional.',
    treatment: 'Diseño de Sonrisa',
  },
  {
    name: 'Carlos Méndez',
    role: 'Empresario',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&q=80',
    rating: 5,
    text: 'Después de años con vergüenza de mi sonrisa, los implantes dentales me devolvieron la confianza. La tecnología 3D que utilizan es impresionante. Recomiendo al Dr. Ruiz totalmente.',
    treatment: 'Implantes Dentales',
  },
  {
    name: 'María Fernanda Torres',
    role: 'Abogada',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&q=80',
    rating: 5,
    text: 'Usé los alineadores invisibles con la Dra. Castillo y los resultados superaron mis expectativas en tiempo récord. La atención personalizada y el seguimiento fueron excelentes.',
    treatment: 'Ortodoncia Invisible',
  },
  {
    name: 'Roberto García',
    role: 'Arquitecto',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80',
    rating: 5,
    text: 'Vine por una emergencia dental y quedé tan satisfecho con la atención que ahora toda mi familia se atiende aquí. Las instalaciones son de primer nivel y el personal es excepcional.',
    treatment: 'Consulta General',
  },
  {
    name: 'Isabella Martínez',
    role: 'Nutricionista',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80',
    rating: 5,
    text: 'El blanqueamiento dental fue increíble. En una sola sesión logré un cambio radical. La tecnología que usan es completamente diferente a otras clínicas que había visitado antes.',
    treatment: 'Blanqueamiento Dental',
  },
]

export function Testimonios() {
  const [active, setActive] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!autoplay) return
    const timer = setInterval(() => setActive((prev) => (prev + 1) % TESTIMONIALS.length), 4500)
    return () => clearInterval(timer)
  }, [autoplay])

  const prev = () => { setAutoplay(false); setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length) }
  const next = () => { setAutoplay(false); setActive((a) => (a + 1) % TESTIMONIALS.length) }

  const t = TESTIMONIALS[active]

  return (
    <section id="testimonios" className="py-28 bg-gradient-to-b from-sky-50/30 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={sectionRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold tracking-widest uppercase mb-6"
          >
            Testimonios
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            Lo que dicen
            <span className="gradient-text"> nuestros pacientes</span>
          </motion.h2>
        </div>

        {/* Testimonial slider */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative glass rounded-3xl p-8 md:p-12 border border-sky-100 shadow-lg bg-white/80"
              >
                {/* Quote icon */}
                <div className="absolute top-6 right-8 text-sky-100">
                  <Quote size={64} fill="currentColor" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="#fbbf24" className="text-amber-400" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-lg md:text-xl text-slate-700 leading-relaxed mb-8 relative z-10 font-light italic">
                  "{t.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-sky-100"
                  />
                  <div>
                    <div className="font-bold text-slate-900">{t.name}</div>
                    <div className="text-sm text-slate-500">{t.role}</div>
                    <div className="text-xs text-sky-500 font-semibold mt-0.5">{t.treatment}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-11 h-11 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-500 hover:border-sky-400 hover:text-sky-500 hover:bg-sky-50 transition-all"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setAutoplay(false); setActive(i) }}
                    className={`h-1.5 rounded-full transition-all duration-400 ${i === active ? 'w-8 bg-sky-500' : 'w-2 bg-slate-200 hover:bg-sky-300'}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-11 h-11 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-500 hover:border-sky-400 hover:text-sky-500 hover:bg-sky-50 transition-all"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Photo Gallery */}
        <PhotoGallery animationDelay={0.2} />
      </div>
    </section>
  )
}
