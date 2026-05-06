import { useState, useEffect } from 'react'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Book', href: '#appointment' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const closeAndScroll = (href) => {
    setOpen(false)
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }, 300)
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(13,34,25,0.96)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(196,151,58,0.12)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="font-serif text-2xl tracking-widest text-cream" style={{ letterSpacing: '0.18em' }}>
            SERENITY
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {links.map(l => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm font-light tracking-widest uppercase text-cream/70 hover:text-cream transition-colors duration-300"
                style={{ letterSpacing: '0.14em' }}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#appointment"
              className="btn-fill px-6 py-2.5 text-xs tracking-widest uppercase border border-gold text-gold hover:text-charcoal font-medium transition-colors duration-400"
              style={{ letterSpacing: '0.14em' }}
            >
              Reserve
            </a>
          </nav>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 w-11 h-11 items-center justify-center z-50"
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-px bg-cream transition-all duration-300"
              style={{
                transform: open ? 'rotate(45deg) translateY(6px)' : 'none',
              }}
            />
            <span
              className="block w-6 h-px bg-cream transition-all duration-300"
              style={{ opacity: open ? 0 : 1 }}
            />
            <span
              className="block w-6 h-px bg-cream transition-all duration-300"
              style={{
                transform: open ? 'rotate(-45deg) translateY(-6px)' : 'none',
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-40 flex flex-col items-center justify-center transition-all duration-400"
        style={{
          background: 'rgba(8,18,12,0.98)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'all' : 'none',
        }}
      >
        {/* Close X */}
        <button
          className="absolute top-6 right-6 w-11 h-11 flex items-center justify-center"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M2 2L18 18M18 2L2 18" stroke="#F5EDD8" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <nav className="flex flex-col items-center gap-8">
          {links.map((l, i) => (
            <button
              key={l.label}
              onClick={() => closeAndScroll(l.href)}
              className="font-serif text-4xl text-cream/80 hover:text-cream transition-colors duration-300 tracking-wide"
              style={{ transitionDelay: open ? `${i * 60}ms` : '0ms' }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => closeAndScroll('#appointment')}
            className="mt-4 px-10 py-4 border border-gold text-gold font-light tracking-widest uppercase text-sm hover:bg-gold hover:text-charcoal transition-all duration-400"
            style={{ letterSpacing: '0.14em', minHeight: '44px' }}
          >
            Reserve
          </button>
        </nav>
      </div>
    </>
  )
}
