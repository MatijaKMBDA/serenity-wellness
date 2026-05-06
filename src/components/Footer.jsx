export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer
      className="py-16 px-6"
      style={{
        background: '#071510',
        borderTop: '1px solid rgba(196,151,58,0.08)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14">
          {/* Brand */}
          <div>
            <div className="font-serif text-xl tracking-widest text-cream mb-4" style={{ letterSpacing: '0.18em' }}>
              SERENITY
            </div>
            <p className="text-cream/35 text-sm font-light leading-relaxed max-w-xs">
              Premium wellness and spa. Where stillness becomes practice, and restoration becomes ritual.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-cream/35 text-xs tracking-widest uppercase mb-5 font-light" style={{ letterSpacing: '0.18em' }}>
              Explore
            </h4>
            <ul className="space-y-3">
              {['Services', 'Experience', 'About', 'Book a Treatment'].map(item => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                    className="text-cream/40 hover:text-cream/70 text-sm font-light transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-cream/35 text-xs tracking-widest uppercase mb-5 font-light" style={{ letterSpacing: '0.18em' }}>
              Contact
            </h4>
            <ul className="space-y-3 text-cream/40 text-sm font-light">
              <li>info@serenityspa.com</li>
              <li>+1 (555) 000-0000</li>
              <li>Open Mon – Sun, 9:00 – 20:00</li>
            </ul>
          </div>
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(196,151,58,0.08)' }}
        >
          <p className="text-cream/20 text-xs font-light">© {year} Serenity Wellness & Spa. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cancellation Policy'].map(item => (
              <a key={item} href="#" className="text-cream/20 hover:text-cream/40 text-xs font-light transition-colors duration-300">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
