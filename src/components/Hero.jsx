import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import slide1 from '../images/slide_hero_1.jpg'
import slide2 from '../images/slide_hero_2.jpg'
import slide3 from '../images/slide_hero_3.jpg'

const SLIDES = [
  {
    img: slide1,
    label: 'Sierra Nevada — Colombia',
    cat: 'Territorio',
  },
  {
    img: slide2,
    label: 'Retrato de estudio — 2024',
    cat: 'Retratos',
  },
  {
    img: slide3,
    label: 'Selva húmeda — Amazonía',
    cat: 'Naturaleza',
  },
]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setCurrent(p => (p + 1) % SLIDES.length), 5000)
    return () => clearInterval(id)
  }, [])

  const slide = SLIDES[current]

  return (
    <section id="inicio" ref={ref} className="relative h-dvh overflow-hidden flex flex-col">

      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div key={current} className="absolute inset-0 z-0"
          initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }} transition={{ duration: 1.2, ease: 'easeInOut' }}>
          <motion.div className="w-full h-full" style={{ y: bgY }}>
            <img src={slide.img} alt={slide.label}
              className="w-full h-full object-cover scale-110"
              style={{ objectPosition: 'center 40%' }} />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Dark overlay — gradients for depth */}
      <div className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(9,9,9,0.4) 0%, rgba(9,9,9,0.15) 40%, rgba(9,9,9,0.65) 80%, rgba(9,9,9,0.95) 100%)' }} />
      <div className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, rgba(9,9,9,0.5) 0%, transparent 60%)' }} />
      <div className="noise-ph absolute inset-0 z-10" />

      {/* Oversized background name watermark */}
      <motion.div
        style={{ opacity: useTransform(scrollYProgress, [0, 0.4], [0.05, 0]) }}
        className="absolute bottom-0 left-0 right-0 z-10 overflow-hidden pointer-events-none select-none">
        <p className="font-display font-bold text-ph-white leading-none whitespace-nowrap"
          style={{ fontSize: 'clamp(8rem, 22vw, 22rem)', letterSpacing: '-0.04em', lineHeight: 0.85, paddingLeft: '2vw' }}>
          MORA
        </p>
      </motion.div>

      {/* Content */}
      <motion.div style={{ y: textY, opacity }}
        className="relative z-20 flex-1 min-h-0 flex flex-col justify-end max-w-7xl mx-auto w-full px-6 lg:px-10 pb-12">

        {/* Slide label */}
        <AnimatePresence mode="wait">
          <motion.div key={`label-${current}`}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-5 self-start">
            <div className="w-6 h-px" style={{ background: '#C9A96E' }} />
            <span className="label-ph">{slide.cat} — {slide.label}</span>
          </motion.div>
        </AnimatePresence>

        {/* Headline */}
        <div className="mb-6">
          {['Andrés Mora', 'Fotógrafo.'].map((line, i) => (
            <div key={i} style={{ overflow: 'hidden' }}>
              <motion.h1
                initial={{ y: '110%' }} animate={{ y: 0 }}
                transition={{ duration: 1.0, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-light text-ph-white block leading-none"
                style={{
                  fontSize: 'clamp(3.5rem, 8vw, 9rem)',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.0,
                  fontStyle: i === 1 ? 'italic' : 'normal',
                  color: i === 1 ? '#C9A96E' : '#F0EDE8',
                  textShadow: '0 4px 32px rgba(0,0,0,0.6)',
                }}>
                {line}
              </motion.h1>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-wrap items-center gap-5">
          <a href="#colecciones" className="btn-ph-gold">
            Ver mi trabajo
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#contacto" className="btn-ph-outline">Reservar sesión</a>
        </motion.div>
      </motion.div>

      {/* Slide indicators */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        className="absolute bottom-8 right-8 z-20 flex items-center gap-2">
        {SLIDES.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)}
            className="transition-all duration-400 rounded-full cursor-pointer"
            style={{
              width: i === current ? '24px' : '6px',
              height: '6px',
              background: i === current ? '#C9A96E' : 'rgba(240,237,232,0.3)',
            }}
            aria-label={`Slide ${i + 1}`} />
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <motion.div
          animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-px bg-ph-gold/50"
          style={{ height: '40px' }} />
        <span className="label-ph" style={{ fontSize: '8px' }}>scroll</span>
      </motion.div>
    </section>
  )
}
