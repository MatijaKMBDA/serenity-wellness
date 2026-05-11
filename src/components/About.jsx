export default function About() {
  return (
    <section id="about" className="relative py-32 px-8 overflow-hidden">
      {/* Background — luxury spa setting, visible */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1920&h=1080&fit=crop&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'saturate(0.65)',
        }}
      />
      {/* Gradient overlay — stronger on text side (right) */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, rgba(247,244,240,0.45) 0%, rgba(247,244,240,0.55) 45%, rgba(247,244,240,0.82) 100%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

          {/* Image */}
          <div className="lg:col-span-5 reveal">
            <div className="relative aspect-[4/5] w-full max-w-sm mx-auto lg:mx-0 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=480&h=600&fit=crop&q=85"
                alt="Serenity Spa practitioner"
                className="w-full h-full object-cover"
                loading="lazy"
                style={{ filter: 'saturate(0.85)' }}
              />
              <div className="absolute top-5 left-5 w-10 h-10 pointer-events-none" style={{ borderTop: '1px solid rgba(28,28,28,0.22)', borderLeft: '1px solid rgba(28,28,28,0.22)' }} />
              <div className="absolute bottom-5 right-5 w-10 h-10 pointer-events-none" style={{ borderBottom: '1px solid rgba(28,28,28,0.22)', borderRight: '1px solid rgba(28,28,28,0.22)' }} />
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-8 reveal">
              <div className="w-8 h-px" style={{ background: 'rgba(28,28,28,0.25)' }} />
              <span className="text-xs tracking-widest uppercase font-light" style={{ letterSpacing: '0.22em', color: '#5a5754' }}>
                Our Story
              </span>
            </div>

            <h2
              className="font-serif font-bold mb-8 reveal"
              style={{
                fontSize:   'clamp(2rem, 4vw, 3.2rem)',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                color:      '#1c1c1c',
                textShadow: '0 1px 6px rgba(247,244,240,0.95)',
              }}
            >
              Born from a belief that<br />
              <em style={{ color: '#5a7a57', fontStyle: 'italic' }}>rest is not a luxury</em>
            </h2>

            <div className="space-y-5 reveal reveal-d1">
              {[
                'Serenity was founded on a single premise: that the most powerful thing we can do for our health is learn to stop. Not pause — stop. Let the body catch up to the life we\'ve built around it.',
                'Our practitioners are chosen not just for technical skill but for presence. The ability to hold space. To sense what the body needs before a word is spoken. This is the standard we hold, and the experience we deliver.',
                'Serenity is not a franchise. It is a single, independent practice — built slowly, built carefully, and built to last. Every decision, from the temperature of our stones to the weight of our linens, is governed by one question: does this serve the guest?',
              ].map((p, i) => (
                <p key={i} className="text-sm font-light leading-relaxed" style={{ color: '#2e2c2a', textShadow: '0 1px 4px rgba(247,244,240,0.88)' }}>
                  {p}
                </p>
              ))}
            </div>

            {/* Decorative separator */}
            <div className="flex items-center gap-4 mt-10 mb-10 reveal reveal-d1">
              <div className="h-px" style={{ width: '40px', background: 'rgba(28,28,28,0.15)' }} />
              <span style={{ color: '#5a7a57', fontSize: '7px' }}>◆</span>
              <div className="h-px" style={{ width: '40px', background: 'rgba(28,28,28,0.15)' }} />
            </div>

            <div className="pt-8 reveal reveal-d2" style={{ borderTop: '1px solid rgba(28,28,28,0.1)' }}>
              <p
                className="font-cormorant text-xl italic font-semibold mb-2"
                style={{ color: '#1c1c1c', textShadow: '0 1px 4px rgba(247,244,240,0.92)' }}
              >
                "The space that allows the body to finally trust it is safe."
              </p>
              <p className="text-xs font-light tracking-wide" style={{ color: '#7a7772', letterSpacing: '0.1em' }}>
                — Founding philosophy
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
