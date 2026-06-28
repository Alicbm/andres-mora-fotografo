import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const SERVICES = [
  {
    num: '01',
    title: 'Retratos & Personas',
    desc: 'Sesiones individuales, parejas o familias. Estudio o locación. Entrego imágenes que capturan esencia, no poses.',
    tags: ['Estudio', 'Exteriores', 'Corporativo', 'Artístico'],
    price: 'Desde $350 USD',
  },
  {
    num: '02',
    title: 'Editorial & Moda',
    desc: 'Fotografía para marcas, diseñadores y proyectos editoriales. Visión conceptual + ejecución técnica impecable.',
    tags: ['Lookbook', 'Catálogo', 'Campaña', 'Revista'],
    price: 'Desde $800 USD',
  },
  {
    num: '03',
    title: 'Eventos & Momentos',
    desc: 'Bodas, eventos corporativos, graduaciones. Documentación discreta y honesta de lo que importa.',
    tags: ['Bodas', 'Corporativo', 'Social', 'Grados'],
    price: 'Desde $500 USD',
  },
  {
    num: '04',
    title: 'Arquitectura & Espacios',
    desc: 'Fotografía de interiores, arquitectura y proyectos inmobiliarios con tratamiento de luz natural.',
    tags: ['Residencial', 'Comercial', 'Diseño de interiores'],
    price: 'Desde $450 USD',
  },
  {
    num: '05',
    title: 'Viaje & Documental',
    desc: 'Proyectos de larga duración, trabajo de campo y fotografía documental. Disponible para viajes internacionales.',
    tags: ['Documental', 'Viaje', 'Expedición', 'Proyecto'],
    price: 'A cotizar',
  },
  {
    num: '06',
    title: 'Gastronomía & Producto',
    desc: 'Fotografía de alimentos, bebidas y productos para marcas, restaurantes y tiendas online.',
    tags: ['Alimentos', 'Bebidas', 'Producto', 'E-commerce'],
    price: 'Desde $300 USD',
  },
]

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="servicios" ref={ref} className="py-20 lg:py-28" style={{ background: '#111111' }}>
      <div className="divider-gold mb-0" />
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-4">
              <span className="font-body text-ph-gold/50 text-[10px] font-medium">04</span>
              <div className="w-6 h-px bg-ph-gold/40" />
              <span className="label-ph">Servicios</span>
            </motion.div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-light text-ph-white leading-none"
                style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5.5rem)', letterSpacing: '-0.03em' }}>
                Lo que ofrezco
              </motion.h2>
            </div>
          </div>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4, duration: 0.7 }}
            className="font-body text-ph-gray text-sm leading-relaxed max-w-sm lg:text-right">
            Cada proyecto es único. Conversemos sobre tu idea y construimos juntos la propuesta visual que necesitas.
          </motion.p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: 'rgba(201,169,110,0.08)' }}>
          {SERVICES.map((s, i) => (
            <motion.div key={s.num}
              initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group p-8 relative overflow-hidden transition-all duration-300 cursor-default"
              style={{ background: '#111111' }}>

              {/* Hover bg */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: 'linear-gradient(135deg, rgba(201,169,110,0.05) 0%, transparent 100%)' }} />

              <div className="relative">
                <div className="flex items-start justify-between mb-6">
                  <span className="font-display font-light text-ph-gold/30 text-4xl leading-none">{s.num}</span>
                  <div className="w-6 h-px mt-3 transition-all duration-300 group-hover:w-10"
                    style={{ background: '#C9A96E', opacity: 0.5 }} />
                </div>

                <h3 className="font-display font-light text-ph-white text-xl mb-3 leading-tight">{s.title}</h3>
                <p className="font-body text-ph-gray text-sm leading-relaxed mb-5">{s.desc}</p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {s.tags.map((t) => (
                    <span key={t} className="font-body text-[9px] font-medium uppercase tracking-wider px-2.5 py-1 rounded-full"
                      style={{ background: 'rgba(201,169,110,0.08)', color: 'rgba(201,169,110,0.65)', border: '1px solid rgba(201,169,110,0.12)' }}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="font-body text-ph-gold text-sm font-medium">{s.price}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7, duration: 0.6 }}
          className="text-center mt-14">
          <p className="font-body text-ph-gray text-sm mb-5">¿Tienes un proyecto diferente en mente?</p>
          <a href="#contacto" className="btn-ph-gold">Cuéntame tu idea</a>
        </motion.div>
      </div>
    </section>
  )
}
