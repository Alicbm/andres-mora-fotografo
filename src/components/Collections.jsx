import { useRef, useState, useCallback, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const SERIES = [
  {
    id: 1,
    title: 'Territorio',
    subtitle: 'Paisaje colombiano',
    year: '2023–2024',
    count: 34,
    img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=900&q=85&fit=crop&crop=center',
    story: 'Un recorrido silencioso por la geografía colombiana. Desde la niebla de la Sierra Nevada hasta las llanuras orientales. La tierra como protagonista y memoria.',
    accent: '#8B9E6E',
    photos: [
      { src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=90&fit=crop', alt: 'Sierra Nevada al amanecer' },
      { src: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=1200&q=90&fit=crop', alt: 'Ciudad Perdida — terrazas ancestrales' },
      { src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&q=90&fit=crop', alt: 'Selva húmeda' },
      { src: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200&q=90&fit=crop', alt: 'Costa Caribe' },
      { src: 'https://images.unsplash.com/photo-1598135753163-6167c1a1ad65?w=1200&q=90&fit=crop', alt: 'Parque Tayrona desde el aire' },
      { src: 'https://images.unsplash.com/photo-1544914379-806667cd5a2b?w=1200&q=90&fit=crop', alt: 'Picos nevados' },
    ],
  },
  {
    id: 2,
    title: 'Retratos',
    subtitle: 'Personas & almas',
    year: '2022–2024',
    count: 58,
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=85&fit=crop&crop=face',
    story: 'El retrato como acto de confianza mutua. Cada imagen es una conversación entre la cámara y quien se deja ver. Dignidad, presencia, historia.',
    accent: '#C9A96E',
    photos: [
      { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=90&fit=crop&crop=face', alt: 'Retrato masculino — luz natural' },
      { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&q=90&fit=crop&crop=face', alt: 'Retrato femenino — estudio' },
      { src: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=900&q=90&fit=crop&crop=face', alt: 'Luz dorada de tarde' },
      { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=90&fit=crop&crop=face', alt: 'Retrato en exteriores' },
      { src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=900&q=90&fit=crop&crop=face', alt: 'Mirada directa' },
      { src: 'https://images.unsplash.com/photo-1488716820095-cbe80883c496?w=900&q=90&fit=crop&crop=face', alt: 'Retrato editorial' },
    ],
  },
  {
    id: 3,
    title: 'Selva',
    subtitle: 'Naturaleza viva',
    year: '2023',
    count: 21,
    img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&q=85&fit=crop&crop=center',
    story: 'La selva como laberinto de luz. Tres semanas en la Amazonía capturando lo que no tiene nombre: la humedad, el sonido, el verde que lo absorbe todo.',
    accent: '#6E9E8B',
    photos: [
      { src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&q=90&fit=crop', alt: 'Dosel de la selva' },
      { src: 'https://images.unsplash.com/photo-1598135753163-6167c1a1ad65?w=1200&q=90&fit=crop', alt: 'Selva costera' },
      { src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=90&fit=crop&crop=bottom', alt: 'Niebla de montaña' },
      { src: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=1200&q=90&fit=crop', alt: 'Raíces antiguas' },
    ],
  },
  {
    id: 4,
    title: 'Caribe',
    subtitle: 'Mar & horizonte',
    year: '2024',
    count: 29,
    img: 'https://images.unsplash.com/photo-1598135753163-6167c1a1ad65?w=900&q=85&fit=crop&crop=center',
    story: 'El Caribe colombiano capturado al amanecer. Tayrona, Palomino, La Guajira. Agua turquesa, cielo sin nubes, el mundo antes de que despierte.',
    accent: '#6E8B9E',
    photos: [
      { src: 'https://images.unsplash.com/photo-1598135753163-6167c1a1ad65?w=1200&q=90&fit=crop', alt: 'Tayrona aéreo' },
      { src: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200&q=90&fit=crop', alt: 'Playa Palomino' },
      { src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=90&fit=crop&crop=top', alt: 'Sierra y mar' },
      { src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&q=90&fit=crop&crop=top', alt: 'Amanecer en la costa' },
      { src: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=1200&q=90&fit=crop&crop=top', alt: 'Horizonte caribeño' },
    ],
  },
  {
    id: 5,
    title: 'Editorial',
    subtitle: 'Moda & estilo',
    year: '2023–2024',
    count: 42,
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&q=85&fit=crop&crop=face',
    story: 'Fotografía de moda con perspectiva documental. Sin poses artificiales — el estilo emerge del movimiento, de la luz disponible, de lo inesperado.',
    accent: '#9E6E8B',
    photos: [
      { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&q=90&fit=crop&crop=face', alt: 'Editorial Colección Verano' },
      { src: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=900&q=90&fit=crop', alt: 'Luz de estudio' },
      { src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=900&q=90&fit=crop', alt: 'Mirada editorial' },
      { src: 'https://images.unsplash.com/photo-1488716820095-cbe80883c496?w=900&q=90&fit=crop', alt: 'Moda al aire libre' },
      { src: 'https://images.unsplash.com/photo-1591084728795-1149f32d9866?w=900&q=90&fit=crop', alt: 'Sesión conceptual' },
    ],
  },
]

/* ── Lightbox ── */
function Lightbox({ photos, index, onClose, onPrev, onNext }) {
  useEffect(() => {
    const fn = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [onClose, onPrev, onNext])

  const photo = photos[index]

  return (
    <motion.div
      className="fixed inset-0 z-[700] flex items-center justify-center"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}>
      <div className="absolute inset-0" style={{ background: 'rgba(9,9,9,0.97)', backdropFilter: 'blur(24px)' }} />

      <button onClick={onClose}
        className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/10 transition-all duration-200"
        style={{ border: '1px solid rgba(240,237,232,0.18)' }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F0EDE8" strokeWidth="1.5">
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <div className="absolute top-5 left-5 z-10 font-body text-ph-white/40 text-xs">
        {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={index}
          initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 flex flex-col items-center"
          onClick={e => e.stopPropagation()}
          style={{ maxWidth: '88vw', maxHeight: '84vh' }}>
          <img src={photo.src} alt={photo.alt}
            style={{ maxWidth: '88vw', maxHeight: '76vh', objectFit: 'contain', borderRadius: '2px' }} />
          <div className="flex items-center gap-3 mt-4">
            <div className="w-4 h-px bg-ph-gold/40" />
            <span className="font-body text-ph-white/45 text-[11px]">{photo.alt}</span>
          </div>
        </motion.div>
      </AnimatePresence>

      <button onClick={(e) => { e.stopPropagation(); onPrev() }}
        className="absolute left-4 z-10 w-11 h-11 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/10 transition-all duration-200"
        style={{ border: '1px solid rgba(240,237,232,0.14)' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F0EDE8" strokeWidth="1.5"><path d="M15 18l-6-6 6-6" /></svg>
      </button>
      <button onClick={(e) => { e.stopPropagation(); onNext() }}
        className="absolute right-4 z-10 w-11 h-11 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/10 transition-all duration-200"
        style={{ border: '1px solid rgba(240,237,232,0.14)' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F0EDE8" strokeWidth="1.5"><path d="M9 18l6-6-6-6" /></svg>
      </button>
    </motion.div>
  )
}

/* ── Collection Modal ── */
function CollectionModal({ series, onClose }) {
  const [lightboxIdx, setLightboxIdx] = useState(null)

  useEffect(() => {
    const fn = (e) => { if (e.key === 'Escape' && lightboxIdx === null) onClose() }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [onClose, lightboxIdx])

  const openLightbox = useCallback((idx) => setLightboxIdx(idx), [])
  const closeLightbox = useCallback(() => setLightboxIdx(null), [])
  const prevPhoto = useCallback(() => setLightboxIdx(i => (i - 1 + series.photos.length) % series.photos.length), [series.photos.length])
  const nextPhoto = useCallback(() => setLightboxIdx(i => (i + 1) % series.photos.length), [series.photos.length])

  return (
    <>
      <motion.div
        className="fixed inset-0 z-[500] flex flex-col"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}>

        {/* Backdrop */}
        <div className="absolute inset-0" style={{ background: 'rgba(9,9,9,0.96)', backdropFilter: 'blur(20px)' }}
          onClick={onClose} />

        {/* Panel — slides up */}
        <motion.div
          className="relative z-10 flex flex-col w-full h-full"
          initial={{ y: '4%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '4%', opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>

          {/* Header */}
          <div className="flex items-center justify-between px-6 lg:px-10 py-5 shrink-0"
            style={{ borderBottom: '1px solid rgba(201,169,110,0.1)' }}>
            <div className="flex items-center gap-4">
              <div className="w-1 h-8 rounded-full" style={{ background: series.accent }} />
              <div>
                <p className="font-body text-[9px] font-medium uppercase tracking-[0.25em]"
                  style={{ color: series.accent }}>{series.subtitle} · {series.year}</p>
                <h2 className="font-display font-light text-ph-white leading-tight"
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', letterSpacing: '-0.02em' }}>
                  {series.title}
                </h2>
              </div>
            </div>
            <button onClick={onClose}
              className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/8 transition-all duration-200 shrink-0"
              style={{ border: '1px solid rgba(201,169,110,0.2)' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F0EDE8" strokeWidth="1.5">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Story + photo count */}
          <div className="px-6 lg:px-10 py-5 shrink-0 flex flex-col sm:flex-row sm:items-center gap-4"
            style={{ borderBottom: '1px solid rgba(201,169,110,0.07)' }}>
            <p className="font-body text-ph-gray text-sm leading-relaxed flex-1 max-w-2xl">{series.story}</p>
            <span className="font-display font-light shrink-0"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 3rem)', color: series.accent, letterSpacing: '-0.03em' }}>
              {series.count} <span className="font-body text-ph-gray-muted text-xs font-normal">fotos</span>
            </span>
          </div>

          {/* Gallery — scrollable */}
          <div className="flex-1 overflow-y-auto px-6 lg:px-10 py-8">
            <div className="masonry-grid">
              {series.photos.map((photo, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.5 }}
                  className="masonry-item group relative overflow-hidden cursor-pointer rounded-sm"
                  onClick={() => openLightbox(i)}>
                  <img src={photo.src} alt={photo.alt} loading="lazy"
                    className="w-full h-auto block transition-transform duration-500 group-hover:scale-105" />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-4"
                    style={{ background: 'linear-gradient(to top, rgba(9,9,9,0.75) 0%, transparent 60%)' }}>
                    <div className="flex items-center gap-2">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={series.accent} strokeWidth="1.5">
                        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                      </svg>
                      <span className="font-body text-ph-white/70 text-[10px]">{photo.alt}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer note inside modal */}
            <div className="flex items-center gap-3 mt-8 pt-6"
              style={{ borderTop: '1px solid rgba(201,169,110,0.08)' }}>
              <div className="w-4 h-px" style={{ background: series.accent, opacity: 0.5 }} />
              <p className="font-body text-ph-gray-muted text-xs">
                Mostrando {series.photos.length} imágenes de esta colección · {series.count} en total
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Lightbox on top of modal */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <Lightbox
            photos={series.photos}
            index={lightboxIdx}
            onClose={closeLightbox}
            onPrev={prevPhoto}
            onNext={nextPhoto}
          />
        )}
      </AnimatePresence>
    </>
  )
}

/* ── Main section ── */
export default function Collections() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [activeSeries, setActiveSeries] = useState(null)

  const openSeries = useCallback((series) => {
    setActiveSeries(series)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeSeries = useCallback(() => {
    setActiveSeries(null)
    document.body.style.overflow = ''
  }, [])

  return (
    <>
      <section id="colecciones" ref={ref} className="py-20 lg:py-28" style={{ background: '#090909' }}>
        <div className="divider-gold mb-0" />

        {/* Header */}
        <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-12">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
            className="flex items-center gap-3 mb-4">
            <span className="font-body text-ph-gold/50 text-[10px] font-medium">01</span>
            <div className="w-6 h-px bg-ph-gold/40" />
            <span className="label-ph">Colecciones</span>
          </motion.div>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-light text-ph-white leading-none"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 6rem)', letterSpacing: '-0.03em' }}>
              Series & proyectos
            </motion.h2>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-light italic text-ph-gold leading-none"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 6rem)', letterSpacing: '-0.03em' }}>
              seleccionados.
            </motion.h2>
          </div>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4, duration: 0.6 }}
            className="font-body text-ph-gray text-sm mt-4">
            Haz clic en cualquier colección para explorar las imágenes completas.
          </motion.p>
        </div>

        {/* Horizontal scroll */}
        <div className="relative">
          <div className="pl-6 lg:pl-10 overflow-x-auto pb-6" style={{ scrollbarWidth: 'none' }}>
            <div className="flex gap-5" style={{ width: 'max-content' }}>
              {SERIES.map((s, i) => (
                <motion.div key={s.id}
                  initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative group cursor-pointer overflow-hidden rounded-lg"
                  style={{ width: '320px', flexShrink: 0 }}
                  onClick={() => openSeries(s)}>

                  <div style={{ aspectRatio: '3/4', overflow: 'hidden', position: 'relative' }}>
                    <img src={s.img} alt={s.title} loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />

                    {/* Base gradient */}
                    <div className="absolute inset-0"
                      style={{ background: 'linear-gradient(to top, rgba(9,9,9,0.92) 0%, rgba(9,9,9,0.3) 50%, transparent 70%)' }} />
                    {/* Hover gradient — more opaque */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: 'linear-gradient(to top, rgba(9,9,9,0.97) 0%, rgba(9,9,9,0.6) 60%, rgba(9,9,9,0.1) 100%)' }} />

                    {/* Number */}
                    <div className="absolute top-4 right-4 font-body text-[10px] font-medium text-ph-white/25">
                      {String(i + 1).padStart(2, '0')}
                    </div>

                    {/* Static info */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 group-hover:opacity-0 transition-opacity duration-300">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-px" style={{ background: s.accent }} />
                        <span className="font-body text-[10px] font-medium uppercase tracking-[0.2em]"
                          style={{ color: s.accent }}>{s.subtitle}</span>
                      </div>
                      <h3 className="font-display font-light text-ph-white text-2xl leading-tight mb-1">{s.title}</h3>
                      <div className="flex items-center justify-between">
                        <span className="font-body text-ph-gray text-[11px]">{s.year}</span>
                        <span className="font-body text-ph-gray text-[11px]">{s.count} fotos</span>
                      </div>
                    </div>

                    {/* Hover info — story + CTA */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-px" style={{ background: s.accent }} />
                        <span className="font-body text-[10px] font-medium uppercase tracking-[0.2em]"
                          style={{ color: s.accent }}>{s.subtitle}</span>
                      </div>
                      <h3 className="font-display font-light text-ph-white text-2xl leading-tight mb-2">{s.title}</h3>
                      <p className="font-body text-ph-white/65 text-[11px] leading-relaxed mb-4">{s.story}</p>
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-body text-[11px] font-medium transition-all duration-200"
                        style={{ background: s.accent, color: '#090909' }}>
                        Ver colección
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
              <div style={{ width: '24px', flexShrink: 0 }} />
            </div>
          </div>
          {/* Fade-right */}
          <div className="absolute top-0 right-0 bottom-6 w-24 pointer-events-none hidden lg:block"
            style={{ background: 'linear-gradient(to left, #090909, transparent)' }} />
        </div>
      </section>

      {/* Collection modal */}
      <AnimatePresence>
        {activeSeries && (
          <CollectionModal series={activeSeries} onClose={closeSeries} />
        )}
      </AnimatePresence>
    </>
  )
}
