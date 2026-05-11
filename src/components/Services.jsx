import { motion } from 'framer-motion'
import { fadeInUp, zoomIn, stagger } from '../animations'

const services = [
  {
    id: 1,
    category: 'Body',
    name: 'Signature Stone Ritual',
    duration: '90 min',
    price: '€140',
    description: 'Volcanic basalt stones melt tension from deep tissue. A full-body reset grounded in heat and intention.',
    img: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&h=600&fit=crop&q=80',
  },
  {
    id: 2,
    category: 'Face',
    name: 'Luminous Glow Facial',
    duration: '60 min',
    price: '€95',
    description: 'Enzyme exfoliation, hyaluronic infusion, and jade cooling sculpt a visibly refreshed complexion.',
    img: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&h=600&fit=crop&q=80',
  },
  {
    id: 3,
    category: 'Couple',
    name: 'Harmony Duo Ritual',
    duration: '2 hr',
    price: '€260',
    description: 'Side-by-side massage and a private soak. Shared restoration for two.',
    img: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&h=600&fit=crop&q=80',
  },
  {
    id: 4,
    category: 'Hydrotherapy',
    name: 'Mineral Float Bath',
    duration: '45 min',
    price: '€75',
    description: 'Dead Sea mineral salts at body temperature. Weightlessness that silences the nervous system.',
    img: '/Aquality-Float-at-Starlite-Motel.jpg',
  },
  {
    id: 5,
    category: 'Mind',
    name: 'Restorative Sound Bath',
    duration: '50 min',
    price: '€85',
    description: 'Tibetan singing bowls and guided breath bring the mind to stillness. Pure frequency healing.',
    img: '/unnamed.webp',
  },
  {
    id: 6,
    category: 'Recovery',
    name: 'Deep Tissue Therapy',
    duration: '75 min',
    price: '€115',
    description: 'Targeted pressure and myofascial release for chronic tension, sports recovery, or postural correction.',
    img: '/therapeutic-vs-deep-tissue-massage-which-is-right-for-you.jpg',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-32 px-8 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-20 reveal">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px" style={{ background: 'rgba(28,28,28,0.2)' }} />
            <span
              className="text-xs tracking-widest uppercase font-light"
              style={{ letterSpacing: '0.22em', color: '#7a7772' }}
            >
              Our Offerings
            </span>
          </div>
          <h2
            className="font-serif font-light mb-6"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', letterSpacing: '-0.02em', color: '#1c1c1c' }}
          >
            Curated Treatments
          </h2>
          <p className="text-sm font-light leading-relaxed max-w-2xl" style={{ color: '#7a7772', lineHeight: 1.9 }}>
            Our treatment collection draws from the world's most restorative traditions — refined, curated, and
            delivered with uncompromising precision. Whether you arrive carrying tension, fatigue, or simply the
            weight of a full life, each ritual is designed to meet you exactly where you are.
          </p>
        </div>

        {/* Gallery grid — staggered entrance */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0"
          style={{ border: '1px solid #e5e1db' }}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-80px' }}
        >
          {services.map((s, i) => (
            <motion.article
              key={s.id}
              variants={fadeInUp}
              className="group flex flex-col cursor-pointer"
              style={{
                borderRight:  (i + 1) % 3 !== 0 ? '1px solid #e5e1db' : 'none',
                borderBottom: i < 3 ? '1px solid #e5e1db' : 'none',
              }}
            >
              {/* Image with zoom-in reveal + hover scale */}
              <div className="overflow-hidden aspect-[4/3]" style={{ position: 'relative' }}>
                <motion.img
                  src={s.img}
                  alt={s.name}
                  variants={zoomIn}
                  whileHover={{ scale: 1.06, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } }}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  style={{ filter: 'saturate(0.88) brightness(0.97)' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(123,145,120,0.04)', mixBlendMode: 'multiply' }} />
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <span
                  className="text-xs tracking-widest uppercase font-light mb-3"
                  style={{ letterSpacing: '0.2em', color: '#7b9178' }}
                >
                  {s.category}
                </span>
                <h3
                  className="font-serif text-xl font-light mb-3"
                  style={{ color: '#1c1c1c', lineHeight: 1.2 }}
                >
                  {s.name}
                </h3>
                <p
                  className="text-sm font-light leading-relaxed flex-1"
                  style={{ color: '#7a7772' }}
                >
                  {s.description}
                </p>
                <div
                  className="flex items-center justify-between mt-6 pt-5"
                  style={{ borderTop: '1px solid #e5e1db' }}
                >
                  <span className="text-xs font-light" style={{ color: '#b0aca5', letterSpacing: '0.06em' }}>
                    {s.duration}
                  </span>
                  <span className="font-serif text-base font-light" style={{ color: '#1c1c1c' }}>
                    {s.price}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="text-center mt-16 reveal">
          <a
            href="#appointment"
            className="btn-ghost inline-flex items-center justify-center px-14 py-4 text-xs tracking-widest uppercase font-light"
            style={{ letterSpacing: '0.18em', minHeight: '52px' }}
          >
            Book Any Treatment
          </a>
        </div>
      </div>
    </section>
  )
}
