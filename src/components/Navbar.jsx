import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LINKS = [
  { label: 'Colecciones', href: '#colecciones' },
  { label: 'Galería',     href: '#galeria' },
  { label: 'Sobre mí',   href: '#sobre' },
  { label: 'Servicios',  href: '#servicios' },
  { label: 'Contacto',   href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(9,9,9,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,169,110,0.1)' : '1px solid transparent',
        }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16 lg:h-18">

          {/* Logo — name */}
          <a href="#inicio" className="flex flex-col leading-none cursor-pointer">
            <span className="font-display font-light text-ph-white text-xl tracking-wide">Andrés Mora</span>
            <span className="font-body text-[9px] uppercase tracking-[0.3em] text-ph-gold/70 mt-0.5">Fotografía</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {LINKS.map((l) => (
              <a key={l.label} href={l.href}
                className="font-body text-[11px] uppercase tracking-[0.18em] text-ph-gray hover:text-ph-white transition-colors duration-200 cursor-pointer">
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a href="#contacto"
            className="hidden lg:inline-flex btn-ph-outline text-xs py-2.5 px-5">
            Reservar sesión
          </a>

          {/* Mobile hamburger */}
          <button className="lg:hidden flex flex-col gap-1.5 cursor-pointer p-1" onClick={() => setOpen(!open)}
            aria-label="Menú">
            <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 8 : 0 }}
              className="block w-6 h-px bg-ph-white transition-all" />
            <motion.span animate={{ opacity: open ? 0 : 1 }}
              className="block w-6 h-px bg-ph-white" />
            <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -8 : 0 }}
              className="block w-6 h-px bg-ph-white" />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[90] flex flex-col"
            style={{ background: 'rgba(9,9,9,0.97)', backdropFilter: 'blur(20px)' }}>
            <div className="h-16" />
            <nav className="flex flex-col gap-1 px-8 pt-10">
              {LINKS.map((l, i) => (
                <motion.a key={l.label} href={l.href} onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="font-display font-light text-4xl text-ph-white py-3 border-b cursor-pointer"
                  style={{ borderColor: 'rgba(201,169,110,0.1)' }}>
                  {l.label}
                </motion.a>
              ))}
              <motion.a href="#contacto" onClick={() => setOpen(false)}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
                className="btn-ph-gold mt-8 self-start">
                Reservar sesión
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
