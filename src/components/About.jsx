export default function About() {
  return (
    <section id="about" className="py-32 px-6" style={{ background: '#0D2219' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Image placeholder */}
          <div className="lg:col-span-5 reveal">
            <div
              className="relative aspect-[4/5] w-full max-w-sm mx-auto lg:mx-0"
              style={{
                background: 'linear-gradient(135deg, rgba(74,139,106,0.06) 0%, rgba(13,34,25,0.9) 100%)',
                border: '1px solid rgba(196,151,58,0.1)',
              }}
            >
              <img
                src="https://placehold.co/480x600/0D2219/4A8B6A"
                alt="Serenity Spa interior"
                className="w-full h-full object-cover opacity-60"
                loading="lazy"
              />
              {/* Gold accent corner */}
              <div
                className="absolute top-5 left-5 w-12 h-12 pointer-events-none"
                style={{
                  borderTop: '1px solid rgba(196,151,58,0.4)',
                  borderLeft: '1px solid rgba(196,151,58,0.4)',
                }}
              />
              <div
                className="absolute bottom-5 right-5 w-12 h-12 pointer-events-none"
                style={{
                  borderBottom: '1px solid rgba(196,151,58,0.4)',
                  borderRight: '1px solid rgba(196,151,58,0.4)',
                }}
              />
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-8 reveal">
              <div className="w-8 h-px bg-gold/40" />
              <span className="text-gold/70 text-xs tracking-widest uppercase font-light" style={{ letterSpacing: '0.22em' }}>
                Our Story
              </span>
            </div>
            <h2
              className="font-serif font-light text-cream mb-8 reveal"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}
            >
              Born from a belief that<br />
              <em style={{ color: '#C4973A', fontStyle: 'italic' }}>rest is not a luxury</em>
            </h2>
            <div className="space-y-5 reveal reveal-d1">
              <p className="text-cream/50 font-light leading-relaxed text-base">
                Serenity was founded on a single premise: that the most powerful thing we can do for our health is learn to stop. Not pause — stop. Let the body catch up to the life we've built around it.
              </p>
              <p className="text-cream/50 font-light leading-relaxed text-base">
                Our practitioners are chosen not just for technical skill but for presence. The ability to hold space. To sense what the body needs before a word is spoken. This is the standard we hold, and the experience we deliver.
              </p>
            </div>

            <div
              className="mt-12 pt-8 reveal reveal-d2"
              style={{ borderTop: '1px solid rgba(196,151,58,0.1)' }}
            >
              <div className="flex items-center gap-5">
                <div
                  className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(196,151,58,0.04)' }}
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M3 9 C3 9, 5 5, 9 5 C13 5, 15 9, 15 9 C15 9, 13 13, 9 13 C5 13, 3 9, 3 9Z" stroke="#C4973A" strokeWidth="1.1" fill="none" />
                    <circle cx="9" cy="9" r="2.5" stroke="#C4973A" strokeWidth="1.1" />
                  </svg>
                </div>
                <div>
                  <p className="text-cream font-serif text-base italic font-light">
                    "The space that allows the body to finally trust it is safe."
                  </p>
                  <p className="text-cream/35 text-xs mt-1 font-light tracking-wide">— Founding philosophy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
