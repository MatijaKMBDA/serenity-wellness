import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeInUp, stagger } from '../animations'

const pillars = [
  {
    number: '01',
    label:  'Thermal Circuit',
    desc:   'Steam room, cold plunge, infrared sauna — a full thermal journey precedes every treatment. The body is primed, the nervous system ready, the tissues receptive. This is not a perk. It is the foundation of everything that follows.',
  },
  {
    number: '02',
    label:  'Expert Practitioners',
    desc:   'Each therapist holds advanced certification and a minimum of 500 supervised hours in their modality. No generalists, no exceptions. We select for presence as much as skill — the ability to listen with hands before words.',
  },
  {
    number: '03',
    label:  'Clean Formulas',
    desc:   'Every product used in our rooms is certified organic, sustainably sourced, and free from synthetic fragrance, parabens, and petroleum derivatives. If we would not use it ourselves, it does not enter the room.',
  },
  {
    number: '04',
    label:  'Private Suites',
    desc:   'All treatment rooms are fully private. No shared corridors, no ambient noise, no interruptions. From arrival to departure, the quiet is total. Some guests call it the rarest thing they have ever experienced.',
  },
]

const stats = [
  { target: 12,   suffix: '+', label: 'Years of practice' },
  { target: 4800, suffix: '+', label: 'Guests restored' },
  { target: 100,  suffix: '%', label: 'Organic products' },
  { target: 18,   suffix: '',  label: 'Expert therapists' },
]

function StatCounter({ target, suffix, label, index }) {
  const ref    = useRef(null)
  const rafRef = useRef(null)
  const isInView = useInView(ref, { once: false, margin: '-50px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      setCount(0)
      return
    }
    const duration = 1800
    let startTime = null
    const animate = (ts) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      const eased    = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        setCount(target)
      }
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [isInView, target])

  const formatted = count >= 1000 ? count.toLocaleString() : String(count)

  return (
    <div
      ref={ref}
      className="py-14 px-8 text-center"
      style={{ borderRight: index < 3 ? '1px solid rgba(28,28,28,0.08)' : 'none' }}
    >
      <div
        className="font-serif font-bold mb-2"
        style={{ fontSize: 'clamp(2.2rem, 3.5vw, 3.2rem)', color: '#1c1c1c', letterSpacing: '-0.02em', lineHeight: 1 }}
      >
        {formatted}{suffix}
      </div>
      <div
        className="text-xs font-light tracking-wider uppercase"
        style={{ letterSpacing: '0.18em', color: 'rgba(28,28,28,0.45)', marginTop: '0.5rem' }}
      >
        {label}
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="py-32 px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Left */}
          <div>
            <div className="flex items-center gap-4 mb-8 reveal">
              <div className="w-8 h-px" style={{ background: 'rgba(28,28,28,0.2)' }} />
              <span
                className="text-xs tracking-widest uppercase font-light"
                style={{ letterSpacing: '0.22em', color: '#7a7772' }}
              >
                The Serenity Way
              </span>
            </div>
            <h2
              className="font-serif font-light mb-8 reveal"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', letterSpacing: '-0.02em', lineHeight: 1.1, color: '#1c1c1c' }}
            >
              A different<br />
              <em style={{ color: '#7b9178', fontStyle: 'italic' }}>standard</em> of care.
            </h2>
            <p className="font-light leading-relaxed text-sm max-w-md reveal" style={{ color: '#7a7772' }}>
              Most spas offer services. We offer transformation. From arrival to departure,
              every detail is calibrated to your nervous system's restoration.
            </p>
            <p className="font-light leading-relaxed text-sm max-w-md reveal mt-5" style={{ color: '#7a7772' }}>
              We have spent over a decade asking what a spa should truly feel like — not the idea of one, but the lived experience. These four pillars are our answer.
            </p>

            {/* Decorative vertical accent */}
            <div className="mt-14 reveal" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ width: '1px', height: '60px', background: 'linear-gradient(to bottom, rgba(123,145,120,0.6), rgba(123,145,120,0.05))' }} />
              <p className="text-xs font-light italic" style={{ color: '#b0aca5', letterSpacing: '0.06em' }}>
                "Every detail is calibrated — nothing left to chance."
              </p>
            </div>
          </div>

          {/* Right — pillars with stagger */}
          <motion.div
            className="flex flex-col gap-10"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: '-60px' }}
          >
            {pillars.map((p) => (
              <motion.div
                key={p.number}
                variants={fadeInUp}
                className="flex gap-8 items-start"
                style={{ borderTop: '1px solid #e5e1db', paddingTop: '2rem' }}
              >
                <span
                  className="font-serif text-2xl font-light shrink-0"
                  style={{ color: 'rgba(28,28,28,0.15)', lineHeight: 1 }}
                >
                  {p.number}
                </span>
                <div>
                  <h3
                    className="font-serif text-lg font-light mb-2"
                    style={{ color: '#1c1c1c' }}
                  >
                    {p.label}
                  </h3>
                  <p className="text-sm font-light leading-relaxed" style={{ color: '#7a7772' }}>
                    {p.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats bar — champagne, airy */}
        <motion.div
          className="mt-28 grid grid-cols-2 md:grid-cols-4 gap-0"
          style={{
            background:   '#F7F3F0',
            borderRadius: 2,
            border:       '1px solid rgba(28,28,28,0.06)',
          }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {stats.map((s, i) => (
            <StatCounter key={s.label} target={s.target} suffix={s.suffix} label={s.label} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
