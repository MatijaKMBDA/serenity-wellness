import { motion } from 'framer-motion'
import { fadeInUp, stagger } from '../animations'

const pillars = [
  {
    numeral:  'I',
    title:    'The Thermal Journey',
    subtitle: 'Complimentary with every booking',
    body:     'Journey through steam room, infrared sauna, and cold plunge therapy — in deliberate sequence. The contrast of sustained heat and cold immersion prepares the body for deeper healing: opening tissue, calming the nervous system, and setting the stage for everything that follows. Not a perk. A prerequisite to every treatment at Serenity.',
  },
  {
    numeral:  'II',
    title:    'Botanical Consultation',
    subtitle: 'Bespoke organic blend — made for you today',
    body:     'Before your treatment begins, our therapists conduct a personalised assessment of your skin, stress patterns, and health intentions. From this, a bespoke botanical blend is prepared on the day — cold-pressed organic oils, plant extracts, and mineral compounds selected exclusively for you. Unused portions are yours to take home.',
  },
  {
    numeral:  'III',
    title:    'Your Private Sanctuary',
    subtitle: 'Total seclusion — personalised soundscape',
    body:     'Every suite at Serenity is fully private. No shared corridors, no ambient noise from adjacent rooms. Before you begin, choose your soundscape — deep forest rain, Tibetan bowl frequencies, or complete silence. From the moment you arrive to the moment you leave, your environment is yours alone to command.',
  },
]

export default function SerenityExperience() {
  return (
    <section
      className="py-32 px-8"
      style={{ background: '#181615' }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-20 reveal">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px" style={{ background: 'rgba(249,247,244,0.18)' }} />
            <span
              className="text-xs tracking-widest uppercase font-light"
              style={{ letterSpacing: '0.22em', color: 'rgba(249,247,244,0.4)' }}
            >
              Included in Every Visit
            </span>
          </div>
          <h2
            className="font-serif font-bold"
            style={{
              fontSize:      'clamp(2.2rem, 4.5vw, 3.8rem)',
              letterSpacing: '-0.02em',
              lineHeight:    1.05,
              color:         '#f9f7f4',
            }}
          >
            The Serenity{' '}
            <em style={{ color: '#7b9178', fontStyle: 'italic' }}>Experience</em>
          </h2>
        </div>

        {/* Three pillars — staggered */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-0"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-80px' }}
        >
          {pillars.map((p, i) => (
            <motion.div
              key={p.numeral}
              variants={fadeInUp}
              className="py-12 lg:py-0"
              style={{
                borderRight:  i < 2 ? '1px solid rgba(249,247,244,0.06)' : 'none',
                borderBottom: 'none',
                paddingRight: i < 2 ? '3.5rem' : '0',
                paddingLeft:  i > 0 ? '3.5rem' : '0',
              }}
            >
              {/* Numeral */}
              <div
                className="font-cormorant font-light mb-6"
                style={{ fontSize: '4rem', lineHeight: 1, color: 'rgba(123,145,120,0.25)' }}
              >
                {p.numeral}
              </div>

              {/* Diamond separator */}
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px" style={{ width: '24px', background: '#7b9178', opacity: 0.6 }} />
                <span style={{ color: '#7b9178', fontSize: '6px', opacity: 0.8 }}>◆</span>
              </div>

              <h3
                className="font-serif font-bold mb-2"
                style={{ fontSize: 'clamp(1.3rem, 2vw, 1.65rem)', color: '#f9f7f4', lineHeight: 1.2 }}
              >
                {p.title}
              </h3>
              <p
                className="text-xs tracking-widest uppercase font-light mb-6"
                style={{ letterSpacing: '0.18em', color: '#7b9178' }}
              >
                {p.subtitle}
              </p>
              <p
                className="text-sm font-light leading-relaxed"
                style={{ color: 'rgba(249,247,244,0.5)', lineHeight: 1.9 }}
              >
                {p.body}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom rule */}
        <div
          className="mt-20 pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 reveal"
          style={{ borderTop: '1px solid rgba(249,247,244,0.06)' }}
        >
          <p className="text-sm font-light italic" style={{ color: 'rgba(249,247,244,0.35)', fontFamily: 'Cormorant Garamond, serif' }}>
            All three elements are included, complimentary, with every treatment booked at Serenity.
          </p>
          <a
            href="#appointment"
            className="shrink-0 text-xs tracking-widest uppercase font-light transition-opacity duration-300 hover:opacity-50"
            style={{ letterSpacing: '0.2em', color: '#7b9178' }}
          >
            Book a Treatment →
          </a>
        </div>

      </div>
    </section>
  )
}
