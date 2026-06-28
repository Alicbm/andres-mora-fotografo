import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const REVIEWS = [
  {
    id: 1,
    name: 'Valentina Ríos',
    role: 'Directora creativa — Studio VAR',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=85&fit=crop&crop=face',
    text: 'Andrés tiene la capacidad de encontrar la imagen dentro de la escena antes de que la escena suceda. Trabajamos juntos en un editorial de moda y el resultado superó todo lo que habíamos imaginado. Sus fotos no necesitan descripción.',
    project: 'Editorial Colección Verano 2024',
  },
  {
    id: 2,
    name: 'Juan Pablo Estrada',
    role: 'Arquitecto — Estrada + Moreno',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=85&fit=crop&crop=face',
    text: 'Necesitábamos fotografiar tres proyectos de arquitectura con personalidades muy distintas. Andrés entendió el alma de cada espacio y lo tradujo en imágenes que nuestros clientes enmarcaron. La comunicación durante todo el proceso fue impecable.',
    project: 'Fotografía de arquitectura — 3 proyectos',
  },
  {
    id: 3,
    name: 'Sofía Mendoza',
    role: 'Novia — Boda Santa Marta 2023',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=85&fit=crop&crop=face',
    text: 'Ni siquiera sentimos que había un fotógrafo el día de nuestra boda. Andrés estuvo ahí, discreto y presente, y las fotos que entregó tienen algo que ningún otro fotógrafo capturó nunca: el sentimiento real del día.',
    project: 'Boda en Playa — Santa Marta',
  },
  {
    id: 4,
    name: 'Mateo Guerrero',
    role: 'CEO — Guerrero & Asociados',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=85&fit=crop&crop=face',
    text: 'Encargué el book corporativo para nuestra empresa de 40 personas. Andrés organizó las sesiones con una eficiencia increíble y el resultado fue tan bueno que actualizamos todo nuestro branding visual basándonos en esas fotografías.',
    project: 'Fotografía corporativa — equipo completo',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [current, setCurrent] = useState(0)
  const [dir, setDir] = useState(1)

  useEffect(() => {
    const id = setInterval(() => { setDir(1); setCurrent(p => (p + 1) % REVIEWS.length) }, 6000)
    return () => clearInterval(id)
  }, [])

  const navigate = (idx) => {
    setDir(idx > current ? 1 : -1)
    setCurrent(idx)
  }

  const r = REVIEWS[current]

  return (
    <section id="testimonios" ref={ref} className="py-20 lg:py-28 relative overflow-hidden" style={{ background: '#090909' }}>
      <div className="divider-gold mb-0" />

      {/* Big quote decoration */}
      <div className="absolute top-0 right-8 pointer-events-none select-none"
        style={{ fontSize: '28rem', lineHeight: 1, color: 'rgba(201,169,110,0.03)', fontFamily: 'Cormorant Garamond, serif', fontWeight: 700 }}>
        "
      </div>

      <div className="relative max-w-5xl mx-auto px-6 lg:px-10">

        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className="flex items-center gap-3 mb-12">
          <span className="font-body text-ph-gold/50 text-[10px] font-medium">05</span>
          <div className="w-6 h-px bg-ph-gold/40" />
          <span className="label-ph">Testimonios</span>
        </motion.div>

        <AnimatePresence mode="wait" custom={dir}>
          <motion.div key={current} custom={dir}
            initial={{ opacity: 0, x: dir * 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -dir * 30 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>

            {/* Quote */}
            <div style={{ overflow: 'hidden' }}>
              <p className="font-display font-light italic text-ph-white leading-relaxed mb-10"
                style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2.4rem)', letterSpacing: '-0.01em', textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}>
                "{r.text}"
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden shrink-0"
                  style={{ border: '1px solid rgba(201,169,110,0.3)' }}>
                  <img src={r.avatar} alt={r.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div>
                  <p className="font-body font-medium text-ph-white text-sm">{r.name}</p>
                  <p className="font-body text-ph-gray text-xs mt-0.5">{r.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-px bg-ph-gold/40" />
                <span className="font-body text-ph-gold/60 text-[10px] italic">{r.project}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center gap-3 mt-12">
          <button onClick={() => navigate((current - 1 + REVIEWS.length) % REVIEWS.length)}
            className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200"
            style={{ border: '1px solid rgba(201,169,110,0.25)' }}
            onMouseOver={e => e.currentTarget.style.borderColor = 'rgba(201,169,110,0.6)'}
            onMouseOut={e => e.currentTarget.style.borderColor = 'rgba(201,169,110,0.25)'}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="flex gap-2">
            {REVIEWS.map((_, i) => (
              <button key={i} onClick={() => navigate(i)}
                className="rounded-full cursor-pointer transition-all duration-300"
                style={{ width: i === current ? '24px' : '6px', height: '6px', background: i === current ? '#C9A96E' : 'rgba(201,169,110,0.25)' }}
                aria-label={`Reseña ${i + 1}`} />
            ))}
          </div>
          <button onClick={() => navigate((current + 1) % REVIEWS.length)}
            className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200"
            style={{ border: '1px solid rgba(201,169,110,0.25)' }}
            onMouseOver={e => e.currentTarget.style.borderColor = 'rgba(201,169,110,0.6)'}
            onMouseOut={e => e.currentTarget.style.borderColor = 'rgba(201,169,110,0.25)'}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
