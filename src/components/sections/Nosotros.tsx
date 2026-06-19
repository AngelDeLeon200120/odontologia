import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { CheckCircle2, Award, Users, TrendingUp } from 'lucide-react'

const STATS = [
  { value: 15, suffix: '+', label: 'Años de experiencia', icon: Award },
  { value: 2400, suffix: '+', label: 'Pacientes atendidos', icon: Users },
  { value: 98, suffix: '%', label: 'Satisfacción', icon: TrendingUp },
  { value: 12, suffix: '', label: 'Especialistas', icon: Award },
]

const TIMELINE = [
  { year: '2009', title: 'Fundación', desc: 'Abrimos nuestras puertas con una visión clara: democratizar la odontología de alta calidad.' },
  { year: '2014', title: 'Expansión Tecnológica', desc: 'Incorporamos el primer escáner 3D y sistema de planificación digital de Guatemala.' },
  { year: '2018', title: 'Centro de Especialidades', desc: 'Ampliamos nuestra clínica para incluir 8 especialidades odontológicas bajo un mismo techo.' },
  { year: '2022', title: 'Certificación Internacional', desc: 'Obtuvimos certificación ISO en procesos de esterilización y protocolos de bioseguridad.' },
  { year: '2024', title: 'Innovación Digital', desc: 'Lanzamos diseño de sonrisa 3D con IA y simulación de resultados en tiempo real.' },
]

const VALUES = [
  'Tecnología de vanguardia actualizada constantemente',
  'Esterilización con estándares hospitalarios',
  'Tratamientos sin dolor con anestesia computarizada',
  'Seguimiento post-tratamiento personalizado',
]

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1600
    const step = Math.ceil(value / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, value])

  return <div ref={ref}>{count.toLocaleString()}{suffix}</div>
}

export function Nosotros() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section id="nosotros" className="py-28 bg-gradient-to-b from-white to-sky-50/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={sectionRef} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold tracking-widest uppercase mb-6"
          >
            Nuestra Historia
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            Más de una década<br />
            <span className="gradient-text">transformando sonrisas</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-500 max-w-xl mx-auto text-lg"
          >
            Nacimos con la misión de hacer accesible la odontología de clase mundial
            sin comprometer la calidad ni la experiencia del paciente.
          </motion.p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-6 text-center border border-slate-100 shadow-sm hover:shadow-md hover:border-sky-200 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center mx-auto mb-4">
                <stat.icon size={22} className="text-sky-500" />
              </div>
              <div className="text-4xl font-extrabold gradient-text mb-1">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Split layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl shadow-sky-100/50">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80"
                alt="Clínica DentaLux"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              className="absolute -right-6 top-1/3 bg-white rounded-2xl p-4 shadow-xl border border-sky-100"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-500 flex items-center justify-center">
                  <Award size={18} className="text-white" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">ISO 9001</div>
                  <div className="text-xs text-slate-400">Certificado</div>
                </div>
              </div>
            </motion.div>
            <div className="absolute -left-4 bottom-12 bg-white rounded-2xl p-4 shadow-xl border border-sky-100">
              <div className="text-2xl font-extrabold gradient-text">98%</div>
              <div className="text-xs text-slate-500">Satisfacción del paciente</div>
            </div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-extrabold text-slate-900 mb-6 tracking-tight"
            >
              Nuestra filosofía: <br />
              <span className="gradient-text">paciente primero</span>
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-slate-500 leading-relaxed mb-8"
            >
              En DentaLux creemos que cada sonrisa cuenta una historia. Por eso tratamos
              a cada paciente con la atención individualizada que merece, combinando la
              más alta tecnología con un enfoque genuinamente humano.
            </motion.p>
            <div className="space-y-3 mb-8">
              {VALUES.map((v, i) => (
                <motion.div
                  key={v}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.07 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 size={18} className="text-sky-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-600 text-sm">{v}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-3xl font-extrabold text-slate-900 mb-14 tracking-tight"
          >
            Nuestra <span className="gradient-text">trayectoria</span>
          </motion.h3>
          <div className="relative">
            {/* Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-sky-200 via-sky-400 to-sky-200 hidden lg:block" />
            <div className="space-y-12">
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: i * 0.08 }}
                  className={`relative flex flex-col lg:flex-row items-center gap-8 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                >
                  {/* Content */}
                  <div className={`w-full lg:w-5/12 ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md hover:border-sky-200 transition-all">
                      <div className="text-sky-500 text-xs font-bold tracking-widest uppercase mb-2">{item.year}</div>
                      <h4 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                  {/* Dot */}
                  <div className="hidden lg:flex w-2/12 justify-center">
                    <div className="w-4 h-4 rounded-full bg-sky-500 border-4 border-white shadow-md shadow-sky-200" />
                  </div>
                  <div className="hidden lg:block w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
