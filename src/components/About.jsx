import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import retrato from '../images/retrato_fotografo.jpg'

const STATS = [
  { value: '8', label: 'Años de oficio' },
  { value: '600+', label: 'Sesiones realizadas' },
  { value: '12', label: 'Países visitados' },
  { value: '3', label: 'Premios fotográficos' },
]

export default function About() {
  const ref = useRef(null)
  const imgRef = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({ target: imgRef, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section id="sobre" ref={ref} className="py-20 lg:py-32" style={{ background: '#090909' }}>
      <div className="divider-gold mb-0" />
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left — photo with parallax */}
          <motion.div
            ref={imgRef}
            initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1">

            {/* Gold frame accent */}
            <div className="absolute -top-4 -left-4 w-24 h-24 pointer-events-none"
              style={{ border: '1px solid rgba(201,169,110,0.3)', borderRight: 'none', borderBottom: 'none' }} />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 pointer-events-none"
              style={{ border: '1px solid rgba(201,169,110,0.3)', borderLeft: 'none', borderTop: 'none' }} />

            <div style={{ overflow: 'hidden', borderRadius: '2px', aspectRatio: '3/4' }}>
              <motion.img
                src={retrato}
                alt="Andrés Mora, fotógrafo"
                loading="lazy"
                className="w-full h-full object-cover"
                style={{ y: imgY, scale: 1.1 }}
              />
            </div>

            {/* Floating years badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute -right-6 top-1/3 p-4 rounded-lg"
              style={{ background: '#C9A96E', minWidth: '110px', textAlign: 'center' }}>
              <p className="font-display font-bold text-ph-black leading-none" style={{ fontSize: '2.5rem' }}>8</p>
              <p className="font-body text-ph-black/70 text-[10px] uppercase tracking-wider mt-0.5">años</p>
            </motion.div>
          </motion.div>

          {/* Right — text */}
          <div className="order-1 lg:order-2">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-6">
              <span className="font-body text-ph-gold/50 text-[10px] font-medium">03</span>
              <div className="w-6 h-px bg-ph-gold/40" />
              <span className="label-ph">Sobre mí</span>
            </motion.div>

            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-light text-ph-white leading-none mb-2"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', letterSpacing: '-0.03em' }}>
                Capturo lo que
              </motion.h2>
            </div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display italic font-light text-ph-gold leading-none mb-8"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', letterSpacing: '-0.03em' }}>
                los ojos olvidan.
              </motion.h2>
            </div>

            <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4, duration: 0.7 }}>
              <p className="font-body text-ph-gray-light text-base leading-loose mb-5">
                Soy Andrés Mora, fotógrafo documental y de retratos con sede en Bogotá, Colombia. Llevo ocho años recorriendo paisajes y personas con una cámara, buscando el instante exacto en que algo ordinario se convierte en imagen que permanece.
              </p>
              <p className="font-body text-ph-gray text-sm leading-loose mb-8">
                Mi trabajo mezcla el rigor técnico con la intuición del momento. No creo en la foto perfecta — creo en la foto honesta. Trabajo con luz natural siempre que es posible y evito la sobreposproducción. La cámara es solo el medio; lo que importa es la presencia.
              </p>

              {/* Quote */}
              <blockquote className="mb-10 pl-5 relative">
                <div className="absolute left-0 top-0 bottom-0 w-px" style={{ background: '#C9A96E' }} />
                <p className="font-display font-light italic text-ph-white text-xl leading-relaxed"
                  style={{ fontSize: 'clamp(1.1rem, 2.2vw, 1.5rem)' }}>
                  "La fotografía es la única forma de arte donde el artista trabaja con tiempo prestado."
                </p>
                <cite className="font-body text-ph-gold text-[11px] not-italic mt-2 block">— Andrés Mora</cite>
              </blockquote>

              <a href="#contacto" className="btn-ph-gold inline-flex">
                Trabajemos juntos
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px mt-20"
          style={{ background: 'rgba(201,169,110,0.1)' }}>
          {STATS.map((s, i) => (
            <div key={i} className="flex flex-col items-center py-10"
              style={{ background: '#090909' }}>
              <p className="font-display font-light text-ph-gold mb-1"
                style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', letterSpacing: '-0.03em' }}>{s.value}</p>
              <p className="font-body text-ph-gray text-xs uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
