import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const PHOTOS = [
  { id: 1,  src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=900&q=85&fit=crop', alt: 'Sierra Nevada al amanecer', cat: 'Territorio', ratio: 'landscape' },
  { id: 2,  src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=85&fit=crop&crop=face', alt: 'Retrato femenino', cat: 'Retratos', ratio: 'portrait' },
  { id: 3,  src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=85&fit=crop', alt: 'Selva amazónica', cat: 'Naturaleza', ratio: 'landscape' },
  { id: 4,  src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=85&fit=crop&crop=face', alt: 'Retrato masculino', cat: 'Retratos', ratio: 'portrait' },
  { id: 5,  src: 'https://images.unsplash.com/photo-1598135753163-6167c1a1ad65?w=1000&q=85&fit=crop', alt: 'Tayrona aéreo', cat: 'Caribe', ratio: 'landscape' },
  { id: 6,  src: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=85&fit=crop&crop=face', alt: 'Retrato de luz natural', cat: 'Retratos', ratio: 'portrait' },
  { id: 7,  src: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=900&q=85&fit=crop', alt: 'Playa Palomino', cat: 'Caribe', ratio: 'landscape' },
  { id: 8,  src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=85&fit=crop&crop=face', alt: 'Retrato urbano', cat: 'Retratos', ratio: 'portrait' },
  { id: 9,  src: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=900&q=85&fit=crop', alt: 'Ciudad Perdida', cat: 'Territorio', ratio: 'landscape' },
  { id: 10, src: 'https://images.unsplash.com/photo-1488716820095-cbe80883c496?w=600&q=85&fit=crop&crop=face', alt: 'Retrato editorial', cat: 'Editorial', ratio: 'portrait' },
  { id: 11, src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=85&fit=crop&crop=face', alt: 'Retrato de estudio', cat: 'Retratos', ratio: 'portrait' },
  { id: 12, src: 'https://images.unsplash.com/photo-1591084728795-1149f32d9866?w=700&q=85&fit=crop', alt: 'Sesión al aire libre', cat: 'Editorial', ratio: 'square' },
]

const CATS = ['Todas', 'Retratos', 'Territorio', 'Caribe', 'Naturaleza', 'Editorial']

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
      className="fixed inset-0 z-[500] flex items-center justify-center"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}>
      <div className="absolute inset-0" style={{ background: 'rgba(9,9,9,0.96)', backdropFilter: 'blur(20px)' }} />

      {/* Close */}
      <button onClick={onClose}
        className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 hover:bg-white/10"
        style={{ border: '1px solid rgba(240,237,232,0.2)' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F0EDE8" strokeWidth="1.5">
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {/* Counter */}
      <div className="absolute top-6 left-6 z-10 font-body text-ph-white/50 text-xs">
        {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
      </div>

      {/* Image */}
      <AnimatePresence mode="wait">
        <motion.div key={photo.id}
          initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col items-center"
          onClick={e => e.stopPropagation()}
          style={{ maxWidth: '90vw', maxHeight: '85vh' }}>
          <img src={photo.src.replace('&q=85', '&q=95').replace('w=600', 'w=1200').replace('w=700', 'w=1200').replace('w=800', 'w=1400').replace('w=900', 'w=1400').replace('w=1000', 'w=1600')}
            alt={photo.alt}
            style={{ maxWidth: '90vw', maxHeight: '78vh', objectFit: 'contain', borderRadius: '4px' }} />
          <div className="flex items-center gap-3 mt-4">
            <div className="w-4 h-px bg-ph-gold/50" />
            <span className="font-body text-ph-white/50 text-[11px]">{photo.alt}</span>
            <span className="font-body text-ph-gold/60 text-[10px] uppercase tracking-wider">· {photo.cat}</span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Prev */}
      <button onClick={(e) => { e.stopPropagation(); onPrev() }}
        className="absolute left-4 lg:left-8 z-10 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 hover:bg-white/10"
        style={{ border: '1px solid rgba(240,237,232,0.15)' }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F0EDE8" strokeWidth="1.5">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      {/* Next */}
      <button onClick={(e) => { e.stopPropagation(); onNext() }}
        className="absolute right-4 lg:right-8 z-10 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 hover:bg-white/10"
        style={{ border: '1px solid rgba(240,237,232,0.15)' }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F0EDE8" strokeWidth="1.5">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </motion.div>
  )
}

export default function Gallery() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [activeCat, setActiveCat] = useState('Todas')
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const filtered = activeCat === 'Todas' ? PHOTOS : PHOTOS.filter(p => p.cat === activeCat)

  const openLightbox = useCallback((idx) => {
    setLightboxIdx(idx)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeLightbox = useCallback(() => {
    setLightboxIdx(null)
    document.body.style.overflow = ''
  }, [])

  const prevPhoto = useCallback(() => {
    setLightboxIdx(i => (i - 1 + filtered.length) % filtered.length)
  }, [filtered.length])

  const nextPhoto = useCallback(() => {
    setLightboxIdx(i => (i + 1) % filtered.length)
  }, [filtered.length])

  return (
    <>
      <section id="galeria" ref={ref} className="py-20 lg:py-28" style={{ background: '#111111' }}>
        <div className="divider-gold mb-0" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
                className="flex items-center gap-3 mb-4">
                <span className="font-body text-ph-gold/50 text-[10px] font-medium">02</span>
                <div className="w-6 h-px bg-ph-gold/40" />
                <span className="label-ph">Galería</span>
              </motion.div>
              <div style={{ overflow: 'hidden' }}>
                <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display font-light text-ph-white leading-none"
                  style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5.5rem)', letterSpacing: '-0.03em' }}>
                  Obras seleccionadas
                </motion.h2>
              </div>
            </div>
            {/* Filter tabs */}
            <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-wrap gap-2">
              {CATS.map((cat) => (
                <button key={cat} onClick={() => setActiveCat(cat)}
                  className="px-4 py-1.5 rounded-full font-body text-[10px] font-medium uppercase tracking-wider cursor-pointer transition-all duration-250"
                  style={{
                    background: activeCat === cat ? '#C9A96E' : 'transparent',
                    color: activeCat === cat ? '#090909' : '#888888',
                    border: `1px solid ${activeCat === cat ? '#C9A96E' : 'rgba(201,169,110,0.2)'}`,
                  }}>
                  {cat}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Masonry grid */}
          <motion.div layout className="masonry-grid">
            <AnimatePresence>
              {filtered.map((photo, i) => (
                <motion.div key={photo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, delay: i * 0.04 }}
                  className="masonry-item group relative overflow-hidden cursor-pointer rounded-sm"
                  style={{ background: '#181818' }}
                  onClick={() => openLightbox(i)}>
                  <img src={photo.src} alt={photo.alt} loading="lazy"
                    className="w-full h-auto block transition-transform duration-500 group-hover:scale-105" />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-350 flex flex-col justify-end p-4"
                    style={{ background: 'linear-gradient(to top, rgba(9,9,9,0.85) 0%, rgba(9,9,9,0.2) 60%, transparent 100%)' }}>
                    <div className="flex items-center gap-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <div className="w-1 h-1 rounded-full bg-ph-gold" />
                      <span className="font-body text-[10px] text-ph-gold uppercase tracking-wider">{photo.cat}</span>
                    </div>
                    <p className="font-display font-light text-ph-white text-sm mt-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">{photo.alt}</p>
                    <div className="w-6 h-px bg-ph-gold/50 mt-2 translate-y-2 group-hover:translate-y-0 transition-all duration-300 delay-100 group-hover:w-10" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {lightboxIdx !== null && (
          <Lightbox
            photos={filtered}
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
