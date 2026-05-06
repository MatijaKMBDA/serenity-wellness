const services = [
  {
    id: 1,
    category: 'Body',
    name: 'Signature Stone Ritual',
    duration: '90 min',
    price: '€140',
    description: 'Volcanic basalt stones melt tension from deep tissue. A full-body reset grounded in heat and intention.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <ellipse cx="14" cy="16" rx="10" ry="7" stroke="#C4973A" strokeWidth="1.2" />
        <ellipse cx="14" cy="14" rx="6" ry="4" stroke="#C4973A" strokeWidth="1.2" opacity="0.5" />
        <path d="M14 4 C14 4, 18 8, 14 12 C10 8, 14 4, 14 4Z" stroke="#C4973A" strokeWidth="1.2" fill="none" />
      </svg>
    ),
  },
  {
    id: 2,
    category: 'Face',
    name: 'Luminous Glow Facial',
    duration: '60 min',
    price: '€95',
    description: 'Enzyme exfoliation, hyaluronic infusion, and jade cooling sculpt a visibly refreshed complexion.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="9" stroke="#C4973A" strokeWidth="1.2" />
        <path d="M10 14 Q14 18 18 14" stroke="#C4973A" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="11" cy="11" r="1.5" fill="#C4973A" opacity="0.6" />
        <circle cx="17" cy="11" r="1.5" fill="#C4973A" opacity="0.6" />
      </svg>
    ),
  },
  {
    id: 3,
    category: 'Couple',
    name: 'Harmony Duo Ritual',
    duration: '2 hr',
    price: '€260',
    description: 'Side-by-side massage and a private soak. Shared restoration for two.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="10" cy="10" r="4" stroke="#C4973A" strokeWidth="1.2" />
        <circle cx="18" cy="10" r="4" stroke="#C4973A" strokeWidth="1.2" />
        <path d="M6 22 Q10 18 14 20 Q18 18 22 22" stroke="#C4973A" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  {
    id: 4,
    category: 'Hydrotherapy',
    name: 'Mineral Float Bath',
    duration: '45 min',
    price: '€75',
    description: 'Dead Sea mineral salts at body temperature. Weightlessness that silences the nervous system.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 18 Q8 14 12 18 Q16 22 20 18 Q24 14 26 18" stroke="#C4973A" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        <path d="M4 14 Q8 10 12 14 Q16 18 20 14 Q24 10 26 14" stroke="#C4973A" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.4" />
        <path d="M14 4 L14 10" stroke="#C4973A" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M10 6 L10 9" stroke="#C4973A" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <path d="M18 6 L18 9" stroke="#C4973A" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },
  {
    id: 5,
    category: 'Mind',
    name: 'Restorative Sound Bath',
    duration: '50 min',
    price: '€85',
    description: 'Tibetan singing bowls and guided breath bring the mind to stillness. Pure frequency healing.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 14 Q8 8 14 14 Q20 20 24 14" stroke="#C4973A" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        <circle cx="14" cy="14" r="2" fill="#C4973A" opacity="0.6" />
        <path d="M14 6 L14 8" stroke="#C4973A" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
        <path d="M14 20 L14 22" stroke="#C4973A" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
        <path d="M6 14 L8 14" stroke="#C4973A" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
        <path d="M20 14 L22 14" stroke="#C4973A" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
      </svg>
    ),
  },
  {
    id: 6,
    category: 'Recovery',
    name: 'Deep Tissue Therapy',
    duration: '75 min',
    price: '€115',
    description: 'Targeted pressure and myofascial release for chronic tension, sports recovery, or postural correction.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M8 20 C8 20, 10 10, 14 8 C18 6, 20 10, 20 14 C20 18, 16 22, 12 20" stroke="#C4973A" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        <circle cx="14" cy="10" r="2" stroke="#C4973A" strokeWidth="1.2" />
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section id="services" className="py-32 px-6" style={{ background: '#0A1810' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 reveal">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-8 h-px bg-gold/40" />
            <span className="text-gold/70 text-xs tracking-widest uppercase font-light" style={{ letterSpacing: '0.22em' }}>
              Our Offerings
            </span>
            <div className="w-8 h-px bg-gold/40" />
          </div>
          <h2
            className="font-serif font-light text-cream mb-5"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', letterSpacing: '-0.02em' }}
          >
            Curated Treatments
          </h2>
          <p className="text-cream/50 font-light max-w-sm mx-auto text-base">
            Each ritual is designed with intention. Every touch, a deliberate act of care.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <article
              key={s.id}
              className={`reveal reveal-d${Math.min(i % 3 + 1, 4)} group p-8 flex flex-col gap-5 cursor-pointer transition-all duration-500`}
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(196,151,58,0.1)',
                borderRadius: 2,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(196,151,58,0.04)'
                e.currentTarget.style.borderColor = 'rgba(196,151,58,0.28)'
                e.currentTarget.style.boxShadow = '0 0 0 1px rgba(196,151,58,0.08)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
                e.currentTarget.style.borderColor = 'rgba(196,151,58,0.1)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div className="flex items-start justify-between">
                <div>{s.icon}</div>
                <span
                  className="text-xs tracking-widest uppercase text-gold/50 font-light"
                  style={{ letterSpacing: '0.18em' }}
                >
                  {s.category}
                </span>
              </div>

              <div>
                <h3 className="font-serif text-xl text-cream font-light mb-2">{s.name}</h3>
                <p className="text-cream/45 text-sm leading-relaxed font-light">{s.description}</p>
              </div>

              <div className="flex items-center justify-between mt-auto pt-4" style={{ borderTop: '1px solid rgba(196,151,58,0.1)' }}>
                <span className="text-cream/40 text-xs font-light tracking-wide">{s.duration}</span>
                <span className="text-gold font-light text-base">{s.price}</span>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 reveal">
          <a
            href="#appointment"
            className="btn-fill inline-block px-12 py-4 border border-gold/50 text-gold/70 hover:text-charcoal font-light tracking-widest uppercase text-xs transition-colors duration-400"
            style={{ letterSpacing: '0.16em', minHeight: '52px', lineHeight: '52px', padding: '0 48px' }}
          >
            Book Any Treatment
          </a>
        </div>
      </div>
    </section>
  )
}
