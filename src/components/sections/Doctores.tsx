import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star } from 'lucide-react'

const InstagramIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)
const LinkedinIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
)
const TwitterIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
)

const DOCTORS = [
  {
    name: 'Dra. Valeria Morales',
    specialty: 'Odontología Estética',
    experience: '12 años',
    rating: 4.9,
    reviews: 280,
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=500&fit=crop&q=80',
    bio: 'Especialista en diseño de sonrisa digital y rehabilitación oral con carillas de porcelana.',
    social: { instagram: '#', linkedin: '#', twitter: '#' },
  },
  {
    name: 'Dr. Alejandro Ruiz',
    specialty: 'Implantología y Cirugía',
    experience: '15 años',
    rating: 5.0,
    reviews: 340,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop&q=80',
    bio: 'Pionero en implantes con planificación 3D y cirugía guiada de mínima invasión.',
    social: { instagram: '#', linkedin: '#', twitter: '#' },
  },
  {
    name: 'Dra. Sofía Castillo',
    specialty: 'Ortodoncia e Invisalign',
    experience: '10 años',
    rating: 4.8,
    reviews: 215,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop&q=80',
    bio: 'Certified Invisalign Provider con especialización en ortodoncia lingual estética.',
    social: { instagram: '#', linkedin: '#', twitter: '#' },
  },
  {
    name: 'Dr. Marco Vásquez',
    specialty: 'Endodoncia',
    experience: '9 años',
    rating: 4.9,
    reviews: 190,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=500&fit=crop&q=80',
    bio: 'Especialista en tratamientos de conducto con microscopio y técnicas rotatorias de última generación.',
    social: { instagram: '#', linkedin: '#', twitter: '#' },
  },
]

function DoctorCard({ doctor, index }: { doctor: (typeof DOCTORS)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-sky-100/60 transition-all duration-500 hover:-translate-y-2">
        {/* Image */}
        <div className="relative h-72 overflow-hidden">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />

          {/* Social on hover */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transform -translate-x-3 group-hover:translate-x-0 transition-all duration-400">
            {[
              { Icon: InstagramIcon, href: doctor.social.instagram },
              { Icon: LinkedinIcon, href: doctor.social.linkedin },
              { Icon: TwitterIcon, href: doctor.social.twitter },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="w-9 h-9 rounded-xl glass flex items-center justify-center text-white hover:bg-sky-500/80 transition-colors"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>

          {/* Rating badge */}
          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5 shadow-sm">
            <Star size={13} fill="#fbbf24" className="text-amber-400" />
            <span className="text-xs font-bold text-slate-900">{doctor.rating}</span>
            <span className="text-xs text-slate-500">({doctor.reviews})</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-1.5">
            {doctor.specialty}
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">{doctor.name}</h3>
          <p className="text-xs text-slate-400 mb-3">{doctor.experience} de experiencia</p>
          <p className="text-sm text-slate-500 leading-relaxed">{doctor.bio}</p>
        </div>
      </div>
    </motion.div>
  )
}

export function Doctores() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section id="doctores" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={sectionRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold tracking-widest uppercase mb-6"
          >
            Nuestro Equipo
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            Especialistas de
            <span className="gradient-text"> clase mundial</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-500 max-w-xl mx-auto"
          >
            Cada miembro de nuestro equipo cuenta con formación internacional
            y certificaciones de las mejores universidades del mundo.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {DOCTORS.map((doctor, i) => (
            <DoctorCard key={doctor.name} doctor={doctor} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
