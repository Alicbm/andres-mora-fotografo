import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const SOCIALS = [
  {
    name: 'Instagram',
    handle: '@andresmorafoto',
    desc: 'Trabajo diario y behind-the-scenes',
    href: 'https://instagram.com/',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'Behance',
    handle: 'behance.net/andresmorafoto',
    desc: 'Proyectos completos con narrativa',
    href: 'https://behance.net/',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 1.202.715 1.93 1.997 1.93.802 0 1.34-.407 1.548-1.01l2.211.129zm-13.537-4.987c.108.849.621 1.507 1.578 1.507.957 0 1.471-.658 1.578-1.507H10.19v-.001zm6.396-1.3c-.12-.848-.682-1.47-1.585-1.47-.903 0-1.476.622-1.584 1.47h3.169zM0 10.78c0 5.022 4.094 9.092 9.149 9.092 3.329 0 6.24-1.728 7.794-4.307l-2.24-1.296C13.517 15.979 11.43 17.12 9.149 17.12c-3.414 0-6.188-2.762-6.188-6.34s2.774-6.34 6.188-6.34c2.178 0 4.203 1.101 5.368 2.854l2.236-1.292C15.052 3.818 12.22 2.22 9.149 2.22 4.094 2.22 0 6.291 0 10.78z"/>
      </svg>
    ),
  },
  {
    name: 'Dribbble',
    handle: 'dribbble.com/andresmorafoto',
    desc: 'Exploración visual y experimentación',
    href: 'https://dribbble.com/',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.816zm-11.62-2.073c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.176zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.823 0-1.622.098-2.4.285zm10.335 3.483c-.218.29-1.935 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.39z"/>
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    handle: 'linkedin.com/in/andresmorafoto',
    desc: 'Perfil profesional y experiencia',
    href: 'https://linkedin.com/',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
]

export default function Connect() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="contacto" ref={ref} className="py-20 lg:py-32 relative overflow-hidden" style={{ background: '#111111' }}>
      <div className="divider-gold mb-0" />

      {/* Big decorative number */}
      <div className="absolute bottom-0 right-0 pointer-events-none select-none overflow-hidden"
        style={{ fontSize: '28rem', lineHeight: 1, color: 'rgba(201,169,110,0.025)', fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, letterSpacing: '-0.05em' }}>
        06
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
            className="flex items-center gap-3 mb-5">
            <span className="font-body text-ph-gold/50 text-[10px] font-medium">06</span>
            <div className="w-6 h-px bg-ph-gold/40" />
            <span className="label-ph">Conectar</span>
          </motion.div>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-light text-ph-white leading-none"
              style={{ fontSize: 'clamp(3rem, 7vw, 7.5rem)', letterSpacing: '-0.035em' }}>
              Hablemos.
            </motion.h2>
          </div>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4, duration: 0.7 }}
            className="font-body text-ph-gray text-base leading-loose mt-5">
            No tengo oficina física, pero estoy siempre disponible. Escríbeme, sígueme, o encuéntrame en las plataformas donde vive mi trabajo.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left — email + WhatsApp */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2, duration: 0.7 }}>
            <p className="font-body text-ph-gray-muted text-[10px] uppercase tracking-[0.2em] mb-4">Contacto directo</p>

            <a href="mailto:hola@andresmorafoto.com"
              className="group flex items-center gap-4 py-5 border-b cursor-pointer transition-all duration-300"
              style={{ borderColor: 'rgba(201,169,110,0.1)' }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-ph-gold/10"
                style={{ border: '1px solid rgba(201,169,110,0.25)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-body text-ph-white text-sm font-medium">hola@andresmorafoto.com</p>
                <p className="font-body text-ph-gray text-[11px] mt-0.5">Proyectos, colaboraciones y cotizaciones</p>
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5"
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-2 group-hover:translate-x-0 transition-transform shrink-0">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

            <a href="https://wa.me/573172823206" target="_blank" rel="noopener noreferrer"
              className="group flex items-center gap-4 py-5 border-b cursor-pointer transition-all duration-300"
              style={{ borderColor: 'rgba(201,169,110,0.1)' }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-ph-gold/10"
                style={{ border: '1px solid rgba(201,169,110,0.25)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#C9A96E">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.12.553 4.107 1.52 5.83L0 24l6.335-1.52A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.814 9.814 0 0 1-5.007-1.364l-.36-.213-3.726.977.997-3.645-.234-.375A9.81 9.81 0 0 1 2.182 12c0-5.42 4.398-9.818 9.818-9.818 5.42 0 9.818 4.398 9.818 9.818 0 5.42-4.398 9.818-9.818 9.818z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-body text-ph-white text-sm font-medium">WhatsApp</p>
                <p className="font-body text-ph-gray text-[11px] mt-0.5">Respuesta rápida · Lun–Sáb 8am–7pm</p>
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5"
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-2 group-hover:translate-x-0 transition-transform shrink-0">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </motion.div>

          {/* Right — social profiles */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.35, duration: 0.7 }}>
            <p className="font-body text-ph-gray-muted text-[10px] uppercase tracking-[0.2em] mb-4">Redes & portafolios</p>

            <div className="flex flex-col gap-0">
              {SOCIALS.map((s, i) => (
                <motion.a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 16 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.07, duration: 0.6 }}
                  className="group flex items-center gap-4 py-5 border-b cursor-pointer transition-all duration-300"
                  style={{ borderColor: 'rgba(201,169,110,0.1)' }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-ph-gold/10"
                    style={{ border: '1px solid rgba(201,169,110,0.2)', color: 'rgba(201,169,110,0.6)' }}>
                    {s.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-ph-white text-sm font-medium">{s.name}</p>
                    <p className="font-body text-ph-gray text-[11px] mt-0.5">{s.desc}</p>
                  </div>
                  <div className="flex flex-col items-end gap-0.5">
                    <span className="font-body text-ph-gold/50 text-[9px]">{s.handle}</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <path d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
