import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  HoverSlider,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover,
} from '@/components/blocks/animated-slideshow'
import { Smile, Zap, Heart, Scan, Star, Wind, Sparkles, Activity } from 'lucide-react'

const SERVICES_CARDS = [
  {
    icon: Smile,
    title: 'Odontología Estética',
    description: 'Blanqueamiento, carillas de porcelana y diseño de sonrisa con tecnología digital.',
    color: 'from-sky-500 to-blue-500',
    bg: 'bg-sky-50',
    image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&q=80',
  },
  {
    icon: Activity,
    title: 'Ortodoncia',
    description: 'Brackets tradicionales, alineadores invisibles y ortodoncia lingual de última generación.',
    color: 'from-violet-500 to-purple-500',
    bg: 'bg-violet-50',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80',
  },
  {
    icon: Zap,
    title: 'Implantes Dentales',
    description: 'Implantes de titanio con planificación 3D y cirugía guiada de alta precisión.',
    color: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50',
    image: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=600&q=80',
  },
  {
    icon: Scan,
    title: 'Diagnóstico Digital',
    description: 'Escáner intraoral 3D, radiografías digitales y tomografías cone-beam.',
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50',
    image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&q=80',
  },
  {
    icon: Wind,
    title: 'Limpiezas Dentales',
    description: 'Profilaxis ultrasónica, remoción de sarro y pulido profesional sin molestias.',
    color: 'from-cyan-500 to-sky-500',
    bg: 'bg-cyan-50',
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&q=80',
  },
  {
    icon: Heart,
    title: 'Consulta General',
    description: 'Evaluación completa, plan de tratamiento personalizado y prevención integral.',
    color: 'from-rose-500 to-pink-500',
    bg: 'bg-rose-50',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&q=80',
  },
  {
    icon: Star,
    title: 'Endodoncia',
    description: 'Tratamientos de conducto con técnicas rotatorias y microscopio dental.',
    color: 'from-indigo-500 to-blue-500',
    bg: 'bg-indigo-50',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&q=80',
  },
  {
    icon: Sparkles,
    title: 'Emergencias 24/7',
    description: 'Atención inmediata ante dolor agudo, fracturas y urgencias dentales.',
    color: 'from-red-500 to-rose-500',
    bg: 'bg-red-50',
    image: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&q=80',
  },
]

const SLIDESHOW_SLIDES = SERVICES_CARDS.slice(0, 6).map((s) => ({
  title: s.title,
  imageUrl: s.image,
}))

function ServiceCard({
  service,
  index,
}: {
  service: (typeof SERVICES_CARDS)[0]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const Icon = service.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 4) * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative bg-white rounded-3xl border border-slate-100 p-7 hover:border-sky-200 shadow-sm hover:shadow-xl hover:shadow-sky-100/60 transition-all duration-400 cursor-pointer overflow-hidden"
    >
      {/* Hover gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50/0 to-sky-100/0 group-hover:from-sky-50/60 group-hover:to-blue-50/40 transition-all duration-500 rounded-3xl" />

      {/* Glow on hover */}
      <div className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-400"
        style={{ background: `linear-gradient(135deg, ${service.color.includes('sky') ? 'rgba(14,165,233,0.08)' : 'rgba(14,165,233,0.05)'}, transparent)` }} />

      <div className="relative z-10">
        {/* Icon */}
        <div className={`w-13 h-13 rounded-2xl ${service.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
          style={{ width: 52, height: 52 }}>
          <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center`}>
            <Icon size={16} className="text-white" />
          </div>
        </div>

        <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-sky-700 transition-colors">
          {service.title}
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed">{service.description}</p>

        {/* Arrow */}
        <div className="mt-5 flex items-center gap-1.5 text-sky-500 text-xs font-semibold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <span>Conocer más</span>
          <span>→</span>
        </div>
      </div>
    </motion.div>
  )
}

export function Servicios() {
  const titleRef = useRef<HTMLDivElement>(null)
  const inView = useInView(titleRef, { once: true, margin: '-80px' })

  return (
    <section id="servicios" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold tracking-widest uppercase mb-6"
          >
            Nuestros Servicios
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            Tratamientos de
            <span className="gradient-text"> alta especialidad</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-500 max-w-xl mx-auto text-lg"
          >
            Combinamos tecnología de punta con la experiencia de nuestros
            especialistas para ofrecerte los mejores resultados.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-24">
          {SERVICES_CARDS.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        {/* Animated Slideshow */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl overflow-hidden border border-slate-100 shadow-lg"
        >
          <HoverSlider className="bg-slate-50 p-8 md:p-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-500 mb-3">
              / nuestras especialidades
            </p>
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="flex flex-col gap-2">
                {SLIDESHOW_SLIDES.map((slide, index) => (
                  <TextStaggerHover
                    key={slide.title}
                    index={index}
                    text={slide.title}
                    className="cursor-pointer text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-slate-800 hover:text-sky-600 transition-colors"
                  />
                ))}
              </div>
              <HoverSliderImageWrap className="w-full lg:w-72 h-56 lg:h-72 rounded-2xl overflow-hidden flex-shrink-0">
                {SLIDESHOW_SLIDES.map((slide, index) => (
                  <div key={slide.title} className="w-full h-full">
                    <HoverSliderImage
                      index={index}
                      imageUrl={slide.imageUrl}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </HoverSliderImageWrap>
            </div>
          </HoverSlider>
        </motion.div>
      </div>
    </section>
  )
}
