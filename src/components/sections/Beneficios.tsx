import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Cpu, Heart, ShieldCheck, Stethoscope, Clock3, Microscope, Sparkles, Globe } from 'lucide-react'

const BENEFITS = [
  {
    icon: Cpu,
    title: 'Tecnología de Punta',
    description: 'Equipos de diagnóstico y tratamiento de última generación: escáner 3D, CAD/CAM y planificación digital.',
    gradient: 'from-sky-400 to-blue-500',
  },
  {
    icon: Heart,
    title: 'Atención Personalizada',
    description: 'Cada tratamiento es diseñado según tus necesidades únicas, con seguimiento continuo de tu caso.',
    gradient: 'from-rose-400 to-pink-500',
  },
  {
    icon: ShieldCheck,
    title: 'Bioseguridad Total',
    description: 'Protocolos de esterilización hospitalarios y materiales biocompatibles certificados internacionalmente.',
    gradient: 'from-emerald-400 to-teal-500',
  },
  {
    icon: Stethoscope,
    title: 'Personal Especializado',
    description: 'Todo nuestro equipo cuenta con posgrados y certificaciones en las mejores instituciones del mundo.',
    gradient: 'from-violet-400 to-purple-500',
  },
  {
    icon: Clock3,
    title: 'Horarios Flexibles',
    description: 'Atendemos de lunes a sábado con citas desde las 7am, adaptándonos a tu agenda.',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    icon: Microscope,
    title: 'Diagnóstico Preciso',
    description: 'Evaluación integral con tecnología de imagen 3D para detectar problemas antes que se agraven.',
    gradient: 'from-cyan-400 to-sky-500',
  },
  {
    icon: Sparkles,
    title: 'Resultados Garantizados',
    description: 'Garantizamos la satisfacción de tus tratamientos con seguimiento y ajustes sin costo adicional.',
    gradient: 'from-indigo-400 to-blue-500',
  },
  {
    icon: Globe,
    title: 'Estándares Internacionales',
    description: 'Certificados ISO 9001 y miembros activos de la Asociación Dental Internacional (FDI).',
    gradient: 'from-slate-400 to-slate-600',
  },
]

export function Beneficios() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section id="beneficios" className="py-28 bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle, #38bdf8 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-sky-400/0 via-sky-400/50 to-sky-400/0" />
      <div className="absolute top-20 left-1/4 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div ref={sectionRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-400/10 border border-sky-400/30 text-sky-300 text-xs font-semibold tracking-widest uppercase mb-6"
          >
            ¿Por qué elegirnos?
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4"
          >
            La diferencia
            <span className="bg-gradient-to-r from-sky-400 to-blue-400 bg-clip-text text-transparent"> DentaLux</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-xl mx-auto"
          >
            No somos una clínica más. Somos el estándar de la excelencia odontológica
            en Guatemala.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {BENEFITS.map((benefit, i) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="group relative glass-dark rounded-3xl p-6 hover:bg-white/10 transition-all duration-400 cursor-default"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{ background: 'radial-gradient(circle at 50% 0%, rgba(14,165,233,0.12), transparent 70%)' }} />

                <div className="relative z-10">
                  <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-sky-300 transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
