import { useState, useEffect } from 'react'

const links = [
  { label: 'Services',   href: '#services' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'About',      href: '#about' },
  { label: 'Book',       href: '#appointment' },
]

function LogoMark({ color = '#1c1c1c' }) {
  return (
    <svg width="22" height="28" viewBox="0 0 22 28" fill="none" aria-hidden>
      <path
        d="M11 1C11 1 1 8.5 1 17a10 10 0 0 0 20 0C21 8.5 11 1 11 1z"
        stroke={color}
        strokeWidth="0.8"
        fill="none"
      />
      <path
        d="M11 1C6.5 7.5 6.5 16 11 22C15.5 16 15.5 7.5 11 1z"
        stroke={color}
        strokeWidth="0.5"
        fill={color}
        fillOpacity="0.07"
      />
      <line x1="11" y1="22" x2="11" y2="27" stroke={color} strokeWidth="0.75" strokeLinecap="round" />
    </svg>
  )
}

export default function Navbar() {
  const [open, setOpen]         = useState(false)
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

  const closeAndScroll = href => {
    setOpen(false)
    setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }), 300)
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background:     scrolled ? 'rgba(255,255,255,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom:   scrolled ? '1px solid rgba(28,28,28,0.06)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

          {/* Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <LogoMark color="#1c1c1c" />
            <div className="flex flex-col leading-none">
              <span
                className="font-serif text-xl tracking-widest"
                style={{ letterSpacing: '0.22em', color: '#1c1c1c' }}
              >
                SERENITY
              </span>
              <span
                className="font-light tracking-widest uppercase"
                style={{ fontSize: '0.5rem', letterSpacing: '0.28em', color: '#7a7772', marginTop: '4px' }}
              >
                WELLNESS &amp; SPA
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-14">
            {links.map(l => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm font-light tracking-widest uppercase transition-opacity duration-300 hover:opacity-40"
                style={{ letterSpacing: '0.2em', color: '#1c1c1c' }}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#appointment"
              className="btn-ghost px-7 py-2.5 text-xs tracking-widest uppercase font-light"
              style={{ letterSpacing: '0.18em', minHeight: '40px', display: 'flex', alignItems: 'center' }}
            >
              Reserve
            </a>
          </nav>

          <button
            className="md:hidden flex flex-col gap-[6px] w-11 h-11 items-center justify-center z-50"
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-px bg-ink transition-all duration-300"
              style={{ transform: open ? 'rotate(45deg) translateY(7px)' : 'none' }}
            />
            <span
              className="block w-6 h-px bg-ink transition-all duration-300"
              style={{ opacity: open ? 0 : 1 }}
            />
            <span
              className="block w-6 h-px bg-ink transition-all duration-300"
              style={{ transform: open ? 'rotate(-45deg) translateY(-7px)' : 'none' }}
            />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-40 flex flex-col items-center justify-center transition-all duration-500"
        style={{
          background:    'rgba(249,247,244,0.98)',
          opacity:       open ? 1 : 0,
          pointerEvents: open ? 'all' : 'none',
        }}
      >
        <button
          className="absolute top-6 right-6 w-11 h-11 flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity duration-200"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M2 2L16 16M16 2L2 16" stroke="#1c1c1c" strokeWidth="1" strokeLinecap="round" />
          </svg>
        </button>

        {/* Mobile brand */}
        <div className="absolute top-6 left-8 flex items-center gap-3">
          <LogoMark color="#1c1c1c" />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-base tracking-widest" style={{ letterSpacing: '0.22em', color: '#1c1c1c' }}>SERENITY</span>
            <span className="font-light tracking-widest uppercase" style={{ fontSize: '0.5rem', letterSpacing: '0.28em', color: '#7a7772', marginTop: '3px' }}>WELLNESS &amp; SPA</span>
          </div>
        </div>

        <nav className="flex flex-col items-center gap-10">
          {links.map((l, i) => (
            <button
              key={l.label}
              onClick={() => closeAndScroll(l.href)}
              className="font-serif text-3xl font-light transition-opacity duration-300 hover:opacity-40"
              style={{ color: '#1c1c1c', transitionDelay: open ? `${i * 55}ms` : '0ms' }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => closeAndScroll('#appointment')}
            className="mt-6 btn-ghost px-14 py-4 text-xs tracking-widest uppercase font-light"
            style={{ letterSpacing: '0.18em', minHeight: '52px' }}
          >
            Reserve
          </button>
        </nav>
      </div>
    </>
  )
}
