import { motion } from 'framer-motion'

const NAV = [
  { label: 'Colecciones', href: '#colecciones' },
  { label: 'Galería',     href: '#galeria' },
  { label: 'Sobre mí',   href: '#sobre' },
  { label: 'Servicios',  href: '#servicios' },
  { label: 'Contacto',   href: '#contacto' },
]

const SOCIAL = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'Behance',
    href: 'https://behance.net/',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 1.202.715 1.93 1.997 1.93.802 0 1.34-.407 1.548-1.01l2.211.129zm-13.537-4.987c.108.849.621 1.507 1.578 1.507.957 0 1.471-.658 1.578-1.507H10.19v-.001zm6.396-1.3c-.12-.848-.682-1.47-1.585-1.47-.903 0-1.476.622-1.584 1.47h3.169zM0 10.78c0 5.022 4.094 9.092 9.149 9.092 3.329 0 6.24-1.728 7.794-4.307l-2.24-1.296C13.517 15.979 11.43 17.12 9.149 17.12c-3.414 0-6.188-2.762-6.188-6.34s2.774-6.34 6.188-6.34c2.178 0 4.203 1.101 5.368 2.854l2.236-1.292C15.052 3.818 12.22 2.22 9.149 2.22 4.094 2.22 0 6.291 0 10.78z"/>
      </svg>
    ),
  },
  {
    name: 'Dribbble',
    href: 'https://dribbble.com/',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.816zm-11.62-2.073c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.176zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.823 0-1.622.098-2.4.285zm10.335 3.483c-.218.29-1.935 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.39z"/>
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: '#090909' }}>

      {/* Top gold line */}
      <div className="divider-gold" />

      {/* Large watermark name */}
      <div className="relative pt-16 pb-0 overflow-hidden">
        <p className="font-display font-bold text-ph-white select-none pointer-events-none leading-none text-center"
          style={{
            fontSize: 'clamp(5rem, 18vw, 18rem)',
            letterSpacing: '-0.05em',
            opacity: 0.03,
            lineHeight: 0.85,
          }}>
          ANDRÉS MORA
        </p>

        {/* Floating logo over watermark */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-4">
          <div className="flex flex-col items-center gap-2">
            {/* Camera aperture icon */}
            <div className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ border: '1px solid rgba(201,169,110,0.3)' }}>
              <div className="w-5 h-5 rounded-full flex items-center justify-center"
                style={{ border: '1.5px solid #C9A96E' }}>
                <div className="w-1.5 h-1.5 rounded-full bg-ph-gold" />
              </div>
            </div>
            <div className="text-center">
              <p className="font-display font-light text-ph-white text-xl tracking-wide">Andrés Mora</p>
              <p className="font-body text-[9px] uppercase tracking-[0.35em] mt-0.5" style={{ color: '#C9A96E' }}>
                Fotografía
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-10">

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10 pt-10"
          style={{ borderTop: '1px solid rgba(201,169,110,0.08)' }}>

          {/* About blurb */}
          <div>
            <p className="font-body text-ph-gray text-sm leading-relaxed">
              Fotógrafo documental y de retratos con base en Bogotá, Colombia. Disponible para proyectos en todo el mundo.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="font-body text-ph-gray-muted text-[9px] uppercase tracking-[0.22em] mb-4">Navegación</p>
            <ul className="flex flex-col gap-2">
              {NAV.map((l) => (
                <li key={l.label}>
                  <a href={l.href}
                    className="font-body text-ph-gray text-sm hover:text-ph-gold transition-colors duration-200 flex items-center gap-2 group cursor-pointer">
                    <span className="w-3 h-px transition-all duration-200 group-hover:w-5"
                      style={{ background: '#C9A96E', opacity: 0.5 }} />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="font-body text-ph-gray-muted text-[9px] uppercase tracking-[0.22em] mb-4">Redes sociales</p>
            <div className="flex flex-col gap-3">
              {SOCIAL.map((s) => (
                <motion.a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 cursor-pointer group"
                  style={{ color: 'rgba(136,136,136,0.7)' }}>
                  <span className="group-hover:text-ph-gold transition-colors duration-200">{s.icon}</span>
                  <span className="font-body text-sm group-hover:text-ph-gold transition-colors duration-200">{s.name}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6"
          style={{ borderTop: '1px solid rgba(201,169,110,0.06)' }}>
          <p className="font-body text-ph-gray-muted text-xs">
            © {new Date().getFullYear()} Andrés Mora Fotografía — Todos los derechos reservados.
          </p>
          <a href="https://alicbarandicadev.vercel.app/" target="_blank" rel="noopener noreferrer"
            className="font-body text-[10px] transition-colors duration-300 hover:text-ph-gold"
            style={{ color: 'rgba(136,136,136,0.4)' }}>
            Dev. <span className="font-semibold">Alic Barandica</span>
          </a>
          <p className="font-body text-ph-gray-muted text-xs">
            Bogotá, Colombia · Disponible worldwide
          </p>
        </div>
      </div>
    </footer>
  )
}
