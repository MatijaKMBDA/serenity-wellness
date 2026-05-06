const pillars = [
  { number: '01', label: 'Thermal Circuit', desc: 'Steam room, cold plunge, infrared sauna — a full thermal journey before every treatment.' },
  { number: '02', label: 'Expert Practitioners', desc: 'Each therapist holds advanced certification in their modality. No generalists.' },
  { number: '03', label: 'Clean Formulas', desc: 'Every product is organic, sustainably sourced, and free from synthetic fragrance.' },
  { number: '04', label: 'Private Suites', desc: 'All treatment rooms are private. No shared spaces, no noise. Complete solitude.' },
]

export default function Experience() {
  return (
    <section id="experience" className="py-32 px-6" style={{ background: '#0D2219' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <div>
            <div className="flex items-center gap-4 mb-8 reveal">
              <div className="w-8 h-px bg-gold/40" />
              <span className="text-gold/70 text-xs tracking-widest uppercase font-light" style={{ letterSpacing: '0.22em' }}>
                The Serenity Way
              </span>
            </div>
            <h2
              className="font-serif font-light text-cream mb-8 reveal"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}
            >
              A different<br />
              <em style={{ color: '#C4973A', fontStyle: 'italic' }}>standard</em> of care.
            </h2>
            <p className="text-cream/50 font-light leading-relaxed text-base max-w-md reveal">
              Most spas offer services. We offer transformation. From arrival to departure,
              every detail is calibrated to your nervous system's restoration.
            </p>
          </div>

          {/* Right — pillars */}
          <div className="flex flex-col gap-8">
            {pillars.map((p, i) => (
              <div
                key={p.number}
                className={`reveal reveal-d${Math.min(i + 1, 4)} flex gap-6 items-start`}
              >
                <span
                  className="font-serif text-3xl font-light shrink-0"
                  style={{ color: 'rgba(196,151,58,0.25)', lineHeight: 1 }}
                >
                  {p.number}
                </span>
                <div>
                  <h3 className="font-serif text-lg text-cream font-light mb-1.5">{p.label}</h3>
                  <p className="text-cream/40 text-sm font-light leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-0 reveal"
          style={{ border: '1px solid rgba(196,151,58,0.12)', borderRadius: 2 }}
        >
          {[
            { value: '12+', label: 'Years of practice' },
            { value: '4,800+', label: 'Guests restored' },
            { value: '100%', label: 'Organic products' },
            { value: '18', label: 'Expert therapists' },
          ].map((s, i) => (
            <div
              key={s.label}
              className="py-10 px-8 text-center"
              style={{
                borderRight: i < 3 ? '1px solid rgba(196,151,58,0.12)' : 'none',
              }}
            >
              <div
                className="font-serif font-light text-cream mb-1"
                style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}
              >
                {s.value}
              </div>
              <div className="text-cream/35 text-xs font-light tracking-wider uppercase" style={{ letterSpacing: '0.14em' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
