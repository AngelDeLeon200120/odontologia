import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Calendar, Clock, User, Phone, Mail, MessageSquare, CheckCircle, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

const SERVICES_LIST = [
  'Odontología Estética',
  'Ortodoncia e Invisalign',
  'Implantes Dentales',
  'Diagnóstico Digital',
  'Limpiezas Dentales',
  'Consulta General',
  'Endodoncia',
  'Emergencia Dental',
]

interface FormData {
  name: string
  phone: string
  email: string
  service: string
  date: string
  time: string
  message: string
}

interface FormErrors {
  [key: string]: string
}

export function Cita() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<FormData>({
    name: '', phone: '', email: '', service: '', date: '', time: '', message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})

  const validate = () => {
    const e: FormErrors = {}
    if (!form.name.trim()) e.name = 'Ingresa tu nombre'
    if (!form.phone.trim()) e.phone = 'Ingresa tu teléfono'
    if (!form.email.includes('@')) e.email = 'Email inválido'
    if (!form.service) e.service = 'Selecciona un servicio'
    if (!form.date) e.date = 'Selecciona una fecha'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1800))
    setLoading(false)
    setSent(true)
  }

  const update = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const inputClass = (field: string) =>
    `w-full px-4 py-3.5 rounded-2xl border text-sm text-slate-800 placeholder-slate-400 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-400/40 ${
      errors[field] ? 'border-red-300 focus:border-red-400' : 'border-slate-200 focus:border-sky-400'
    }`

  return (
    <section id="cita" className="py-28 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 animated-gradient opacity-30" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-sky-50/80 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div ref={sectionRef} className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left */}
          <div className="lg:sticky lg:top-28">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold tracking-widest uppercase mb-6"
            >
              Agenda tu Cita
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 leading-tight"
            >
              Tu sonrisa perfecta
              <span className="gradient-text"> está a un clic</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-slate-500 mb-8 leading-relaxed"
            >
              Agenda tu consulta de evaluación completamente gratuita. Nuestro equipo
              te contactará en menos de 2 horas para confirmar tu cita.
            </motion.p>

            {/* Info cards */}
            {[
              { icon: Calendar, title: 'Horario de Atención', desc: 'Lun - Vie 7:00 AM – 7:00 PM\nSábados 8:00 AM – 5:00 PM' },
              { icon: Phone, title: 'Línea Directa', desc: '+502 1234-5678\n+502 2345-6789' },
              { icon: Mail, title: 'Correo Electrónico', desc: 'citas@dentalux.gt\ninfo@dentalux.gt' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-4 mb-5 p-4 bg-white/80 rounded-2xl border border-slate-100 shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center flex-shrink-0">
                  <item.icon size={18} className="text-sky-500" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 mb-0.5">{item.title}</div>
                  <div className="text-sm text-slate-500 whitespace-pre-line">{item.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl border border-sky-100 shadow-xl p-12 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                  className="w-20 h-20 rounded-full bg-sky-50 flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle size={40} className="text-sky-500" />
                </motion.div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">¡Solicitud recibida!</h3>
                <p className="text-slate-500 mb-6">
                  Hemos recibido tu solicitud de cita. Te contactaremos en menos de 2 horas
                  para confirmar tu cita con el especialista.
                </p>
                <Button onClick={() => setSent(false)} variant="outline">
                  Agendar otra cita
                </Button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl border border-slate-100 shadow-xl p-8"
              >
                <h3 className="text-xl font-bold text-slate-900 mb-6">Información de contacto</h3>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">
                      Nombre completo *
                    </label>
                    <div className="relative">
                      <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Tu nombre"
                        value={form.name}
                        onChange={update('name')}
                        className={`${inputClass('name')} pl-10`}
                      />
                    </div>
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">
                      Teléfono *
                    </label>
                    <div className="relative">
                      <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="tel"
                        placeholder="+502 0000-0000"
                        value={form.phone}
                        onChange={update('phone')}
                        className={`${inputClass('phone')} pl-10`}
                      />
                    </div>
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">
                    Correo electrónico *
                  </label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      placeholder="tu@email.com"
                      value={form.email}
                      onChange={update('email')}
                      className={`${inputClass('email')} pl-10`}
                    />
                  </div>
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>

                <div className="mb-4">
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">
                    Servicio de interés *
                  </label>
                  <div className="relative">
                    <ChevronDown size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <select
                      value={form.service}
                      onChange={update('service')}
                      className={`${inputClass('service')} appearance-none`}
                    >
                      <option value="">Selecciona un servicio</option>
                      {SERVICES_LIST.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  {errors.service && <p className="text-xs text-red-500 mt-1">{errors.service}</p>}
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">
                      Fecha preferida *
                    </label>
                    <div className="relative">
                      <Calendar size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="date"
                        value={form.date}
                        onChange={update('date')}
                        min={new Date().toISOString().split('T')[0]}
                        className={`${inputClass('date')} pl-10`}
                      />
                    </div>
                    {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">
                      Hora preferida
                    </label>
                    <div className="relative">
                      <Clock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <select value={form.time} onChange={update('time')} className={`${inputClass('time')} pl-10 appearance-none`}>
                        <option value="">Cualquier hora</option>
                        {['7:00 AM','8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM'].map(h => (
                          <option key={h} value={h}>{h}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide block mb-1.5">
                    Mensaje adicional
                  </label>
                  <div className="relative">
                    <MessageSquare size={15} className="absolute left-3.5 top-3.5 text-slate-400" />
                    <textarea
                      rows={3}
                      placeholder="Describe brevemente tu situación o consulta..."
                      value={form.message}
                      onChange={update('message')}
                      className={`${inputClass('message')} pl-10 resize-none`}
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Enviando...
                    </span>
                  ) : (
                    'Solicitar Cita Gratuita'
                  )}
                </Button>
                <p className="text-xs text-slate-400 text-center mt-4">
                  Primera consulta sin costo · Respuesta en menos de 2 horas
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
