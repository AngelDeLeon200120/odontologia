import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)
const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
)
const YoutubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
  </svg>
)
const TwitterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
)

const LINKS = {
  Servicios: ['Odontología Estética', 'Ortodoncia', 'Implantes Dentales', 'Diagnóstico Digital', 'Limpiezas', 'Emergencias'],
  Clínica: ['Sobre Nosotros', 'Nuestro Equipo', 'Tecnología', 'Galería', 'Blog', 'Contacto'],
}

export function Footer() {
    return (
    <footer className="bg-slate-950 text-white relative overflow-hidden">
      {/* Top decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/50 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-px bg-sky-400" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-500 flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 48 48" fill="none">
                  <path d="M24 4C18 4 12 8 12 14C12 18 10 22 9 26C8 30 8 36 12 38C15 39.5 17 37 18 34C19 31 20 28 24 28C28 28 29 31 30 34C31 37 33 39.5 36 38C40 36 40 30 39 26C38 22 36 18 36 14C36 8 30 4 24 4Z" fill="white" opacity="0.9" />
                </svg>
              </div>
              <div>
                <div className="text-lg font-bold">DentaLux</div>
                <div className="text-[10px] text-sky-400 tracking-widest uppercase">Dental Premium</div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Clínica odontológica de alta especialidad con tecnología de vanguardia
              y atención personalizada desde 2009.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { Icon: InstagramIcon, href: '#' },
                { Icon: FacebookIcon, href: '#' },
                { Icon: YoutubeIcon, href: '#' },
                { Icon: TwitterIcon, href: '#' },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-sky-500 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-bold text-white mb-5 tracking-wide">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-slate-400 hover:text-sky-400 text-sm transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white mb-5 tracking-wide">Contacto</h4>
            <div className="space-y-4">
              {[
                { Icon: Phone, text: '+502 1234-5678', sub: 'Línea principal' },
                { Icon: Mail, text: 'citas@dentalux.gt', sub: 'Agenda tu cita' },
                { Icon: MapPin, text: 'Zona 10, Ciudad de Guatemala', sub: 'Torre Empresarial, Piso 8' },
                { Icon: Clock, text: 'Lun - Vie: 7am - 7pm', sub: 'Sáb: 8am - 5pm' },
              ].map(({ Icon, text, sub }) => (
                <div key={text} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={14} className="text-sky-400" />
                  </div>
                  <div>
                    <div className="text-sm text-white font-medium">{text}</div>
                    <div className="text-xs text-slate-500">{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © 2025 DentaLux Clínica Dental Premium. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {['Privacidad', 'Términos', 'Cookies'].map((item) => (
              <a key={item} href="#" className="text-sm text-slate-500 hover:text-sky-400 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
