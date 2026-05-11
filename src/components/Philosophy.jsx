import { motion } from 'framer-motion'
import { fadeInUp, stagger } from '../animations'

const beliefs = [
  {
    label: 'Presence',
    text: 'We believe the body knows how to heal. Our role is to create the conditions — silence, warmth, deliberate attention — and then step back. The most profound work happens in the space between touch and stillness.',
  },
  {
    label: 'Simplicity',
    text: 'Luxury is not excess. It is the radical absence of what is unnecessary. Our spaces hold only what serves. Our rituals include only what works. What remains is pure — and powerful.',
  },
  {
    label: 'Integrity',
    text: 'Every touch is intentional. Every product chosen with rigour and care. We use only certified organic, sustainably sourced formulas — because what enters your skin should be as clean as the intention behind it.',
  },
]

export default function Philosophy() {
  return (
    <section id="philosophy" className="relative py-44 px-8 overflow-hidden">
      {/* Background — luxury spa interior */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=1920&h=1080&fit=crop&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'saturate(0.75)',
        }}
      />
      {/* Gradient overlay — reduced so image breathes */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(247,244,240,0.55) 0%, rgba(247,244,240,0.42) 40%, rgba(247,244,240,0.62) 80%, rgba(247,244,240,0.85) 100%)',
        }}
      />

      {/* Thin vertical accents */}
      <div className="absolute hidden lg:block" style={{ left: '5%', top: '50%', transform: 'translateY(-50%)', width: '1px', height: '140px', background: 'linear-gradient(to bottom, transparent, rgba(28,28,28,0.12), transparent)' }} />
      <div className="absolute hidden lg:block" style={{ right: '5%', top: '50%', transform: 'translateY(-50%)', width: '1px', height: '140px', background: 'linear-gradient(to bottom, transparent, rgba(28,28,28,0.12), transparent)' }} />

      <div className="relative max-w-4xl mx-auto text-center">

        <div className="flex items-center justify-center gap-5 mb-20 reveal">
          <div className="w-16 h-px" style={{ background: 'rgba(28,28,28,0.18)' }} />
          <span className="text-xs tracking-widest uppercase font-light" style={{ letterSpacing: '0.22em', color: '#5a5754' }}>
            Our Ethos
          </span>
          <div className="w-16 h-px" style={{ background: 'rgba(28,28,28,0.18)' }} />
        </div>

        <blockquote className="reveal reveal-d1 mb-8">
          <p
            className="font-cormorant font-semibold italic mx-auto"
            style={{
              fontSize:      'clamp(1.9rem, 4.5vw, 3.2rem)',
              lineHeight:    1.3,
              letterSpacing: '-0.01em',
              color:         '#1c1c1c',
              maxWidth:      '24ch',
              textShadow:    '0 1px 8px rgba(247,244,240,0.95)',
            }}
          >
            "Rest is not the reward for productivity.
            It is the{' '}
            <em style={{ color: '#5a7a57' }}>foundation</em>
            {' '}of it."
          </p>
        </blockquote>

        <p
          className="reveal reveal-d1 text-sm font-light leading-relaxed mb-20 mx-auto"
          style={{ color: '#3a3835', maxWidth: '48ch', textShadow: '0 1px 4px rgba(247,244,240,0.9)' }}
        >
          This belief shapes every decision we make — from the temperature of our stones to the weight of our
          linens. At Serenity, restoration is not a by-product. It is the entire point.
        </p>

        {/* Geometric separator */}
        <div className="flex items-center justify-center gap-4 mb-16 reveal">
          <div className="h-px flex-1 max-w-[80px]" style={{ background: 'rgba(28,28,28,0.14)' }} />
          <span style={{ color: '#5a7a57', fontSize: '8px' }}>◆</span>
          <div className="h-px flex-1 max-w-[80px]" style={{ background: 'rgba(28,28,28,0.14)' }} />
        </div>

        {/* Beliefs — staggered */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-16"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-60px' }}
        >
          {beliefs.map(b => (
            <motion.div key={b.label} variants={fadeInUp} className="flex flex-col items-center gap-4">
              <h3
                className="font-serif font-bold italic"
                style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)', color: '#1c1c1c', letterSpacing: '-0.01em', lineHeight: 1.15, textShadow: '0 1px 6px rgba(247,244,240,0.95)' }}
              >
                {b.label}
              </h3>
              <p
                className="font-light"
                style={{ fontSize: '0.9375rem', color: '#3a3835', maxWidth: '26ch', margin: '0 auto', lineHeight: 2, textShadow: '0 1px 3px rgba(247,244,240,0.85)' }}
              >
                {b.text}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
