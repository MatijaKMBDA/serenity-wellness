import { useState, useEffect } from 'react'

const slides = [
  {
    src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1200&h=1600&fit=crop&q=85',
    alt: 'Serenity — serene atmosphere',
  },
  {
    src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&h=1600&fit=crop&q=85',
    alt: 'Hot stone ritual massage',
  },
  {
    src: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=1200&h=1600&fit=crop&q=85',
    alt: 'Premium wellness treatment',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % slides.length), 4000)
    return () => clearInterval(t)
  }, [])

  return (
    <>
      <style>{`
        @media (min-width: 1024px) {
          .hero-wrap { display: grid; grid-template-columns: 58% 1fr; min-height: 100vh; }
          .hero-img-panel { position: relative; overflow: hidden; }
        }
        @media (max-width: 1023px) {
          .hero-wrap { display: flex; flex-direction: column; }
          .hero-img-panel { position: relative; overflow: hidden; height: 340px; }
        }
      `}</style>

      <section className="hero-wrap bg-white">
        {/* Slider panel */}
        <div className="hero-img-panel">
          {slides.map((slide, i) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              style={{
                position:   'absolute',
                inset:      0,
                width:      '100%',
                height:     '100%',
                objectFit:  'cover',
                opacity:    i === current ? 1 : 0,
                transition: 'opacity 1.4s cubic-bezier(0.4,0,0.2,1)',
                filter:     'saturate(0.88) brightness(0.96)',
              }}
            />
          ))}
          {/* Subtle sage color grade */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(123,145,120,0.06), rgba(255,255,255,0.15))', zIndex: 1 }} />
          {/* Slide indicators */}
          <div style={{ position: 'absolute', bottom: '1.75rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 2 }}>
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to slide ${i + 1}`}
                style={{
                  width:      i === current ? '28px' : '6px',
                  height:     '2px',
                  background: i === current ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.38)',
                  border:     'none',
                  cursor:     'pointer',
                  padding:    0,
                  borderRadius: '1px',
                  transition: 'all 0.5s cubic-bezier(0.4,0,0.2,1)',
                }}
              />
            ))}
          </div>
        </div>

        {/* Content panel */}
        <div
          className="flex flex-col justify-center bg-white"
          style={{ padding: 'clamp(4rem,8vw,6rem) clamp(2.5rem,5vw,5rem)', position: 'relative' }}
        >
          {/* Thin left accent line — desktop only */}
          <div
            className="hidden lg:block absolute left-0 top-1/2"
            style={{ width: '1px', height: '120px', transform: 'translateY(-50%)', background: 'linear-gradient(to bottom, transparent, rgba(28,28,28,0.1), transparent)' }}
          />

          <div style={{ maxWidth: '30rem' }}>
            <div className="flex items-center gap-3 mb-12">
              <div className="w-8 h-px" style={{ background: 'rgba(28,28,28,0.2)' }} />
              <span
                className="text-xs tracking-widest uppercase font-light"
                style={{ letterSpacing: '0.22em', color: '#7a7772' }}
              >
                Wellness &amp; Spa
              </span>
            </div>

            <h1
              className="font-serif font-light mb-8"
              style={{ fontSize: 'clamp(2.8rem, 5vw, 5rem)', lineHeight: 1.05, letterSpacing: '-0.02em', color: '#1c1c1c' }}
            >
              Restore.<br />
              <em style={{ fontStyle: 'italic', color: '#7b9178' }}>Renew.</em><br />
              Reconnect.
            </h1>

            <p className="font-light leading-relaxed mb-4 text-sm" style={{ color: '#7a7772', maxWidth: '36ch' }}>
              Premium treatments and therapeutic rituals crafted to return you to yourself.
            </p>
            <p className="font-light leading-relaxed mb-14 text-sm" style={{ color: '#7a7772', maxWidth: '36ch' }}>
              In a world that rewards relentlessness, we offer the rarest thing of all — permission to stop. To be still. To be cared for.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#appointment"
                className="btn-ghost px-10 py-4 text-xs tracking-widest uppercase font-light text-center"
                style={{ letterSpacing: '0.18em', minHeight: '52px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                Book a Treatment
              </a>
              <a
                href="#services"
                className="px-10 py-4 text-xs tracking-widest uppercase font-light text-center transition-opacity duration-300 hover:opacity-40"
                style={{ letterSpacing: '0.18em', minHeight: '52px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7a7772' }}
              >
                View Services
              </a>
            </div>
          </div>

          {/* Scroll cue */}
          <div
            className="hidden lg:flex flex-col items-center gap-3"
            style={{ position: 'absolute', bottom: '3rem', right: '3rem', opacity: 0.3 }}
          >
            <div className="w-px h-16" style={{ background: 'linear-gradient(to bottom, #1c1c1c, transparent)' }} />
            <span
              className="text-xs tracking-widest uppercase font-light"
              style={{ letterSpacing: '0.2em', color: '#1c1c1c', writingMode: 'vertical-lr' }}
            >
              Scroll
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
