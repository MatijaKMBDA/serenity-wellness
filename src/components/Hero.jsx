export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0D2219 0%, #0A1A12 60%, #071510 100%)' }}
    >
      {/* Ambient rings */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 700, height: 700,
          left: '50%', top: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(74,139,106,0.06) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 400, height: 400,
          left: '50%', top: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(196,151,58,0.05) 0%, transparent 70%)',
        }}
      />

      {/* Decorative line */}
      <div className="flex items-center gap-4 mb-10">
        <div className="w-12 h-px bg-gold/40" />
        <span className="text-gold/70 text-xs tracking-widest uppercase font-light" style={{ letterSpacing: '0.22em' }}>
          Wellness &amp; Spa
        </span>
        <div className="w-12 h-px bg-gold/40" />
      </div>

      <h1
        className="font-serif font-light mb-8 text-cream"
        style={{
          fontSize: 'clamp(3rem, 9vw, 7rem)',
          lineHeight: 1.05,
          letterSpacing: '-0.02em',
        }}
      >
        Restore.<br />
        <em style={{ fontStyle: 'italic', color: '#C4973A' }}>Renew.</em><br />
        Reconnect.
      </h1>

      <p className="font-light text-cream/60 max-w-md mx-auto mb-12 text-lg leading-relaxed">
        Premium treatments and therapeutic rituals crafted to return you to yourself.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <a
          href="#appointment"
          className="btn-fill px-10 py-4 bg-transparent border border-gold text-gold hover:text-charcoal font-light tracking-widest uppercase text-sm transition-colors duration-400"
          style={{ letterSpacing: '0.14em', minHeight: '52px', display: 'flex', alignItems: 'center' }}
        >
          Book a Treatment
        </a>
        <a
          href="#services"
          className="px-10 py-4 text-cream/50 hover:text-cream/80 font-light tracking-widest uppercase text-sm transition-colors duration-300"
          style={{ letterSpacing: '0.14em', minHeight: '52px', display: 'flex', alignItems: 'center' }}
        >
          Explore Services
        </a>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs tracking-widest uppercase text-cream" style={{ letterSpacing: '0.2em' }}>Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-cream/40 to-transparent" />
      </div>
    </section>
  )
}
