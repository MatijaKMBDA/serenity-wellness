function IconInstagram() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  )
}

function IconX() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function IconFacebook() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const socials = [
  { label: 'Instagram', href: '#', Icon: IconInstagram },
  { label: 'X',         href: '#', Icon: IconX },
  { label: 'Facebook',  href: '#', Icon: IconFacebook },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer
      className="py-20 px-8"
      style={{
        background:  '#1c1c1c',
        borderTop:   '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">

          {/* Brand */}
          <div>
            <div
              className="font-serif text-xl tracking-widest mb-5"
              style={{ letterSpacing: '0.22em', color: '#f9f7f4' }}
            >
              SERENITY
            </div>
            <p className="text-sm font-light leading-relaxed max-w-xs" style={{ color: 'rgba(249,247,244,0.4)' }}>
              Premium wellness and spa. Where stillness becomes practice, and restoration becomes ritual.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4
              className="text-xs tracking-widest uppercase mb-6 font-light"
              style={{ letterSpacing: '0.18em', color: 'rgba(249,247,244,0.35)' }}
            >
              Explore
            </h4>
            <ul className="space-y-3">
              {['Services', 'Philosophy', 'About', 'Book a Treatment'].map(item => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                    className="text-sm font-light transition-opacity duration-300 hover:opacity-60"
                    style={{ color: 'rgba(249,247,244,0.45)' }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xs tracking-widest uppercase mb-6 font-light"
              style={{ letterSpacing: '0.18em', color: 'rgba(249,247,244,0.35)' }}
            >
              Contact
            </h4>
            <ul className="space-y-3 text-sm font-light" style={{ color: 'rgba(249,247,244,0.45)' }}>
              <li>info@serenityspa.com</li>
              <li>+1 (310) 452-1234</li>
              <li>Open Mon – Sun, 9:00 – 20:00</li>
            </ul>
          </div>
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-xs font-light" style={{ color: 'rgba(249,247,244,0.2)' }}>
            © {year} Serenity Wellness &amp; Spa. All rights reserved.
          </p>

          {/* Social icons */}
          <div className="flex gap-5">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="transition-opacity duration-300 hover:opacity-50"
                style={{ color: 'rgba(249,247,244,0.35)' }}
              >
                <Icon />
              </a>
            ))}
          </div>

          <div className="flex gap-8">
            {['Privacy', 'Terms', 'Cancellation Policy'].map(item => (
              <a
                key={item}
                href="#"
                className="text-xs font-light transition-opacity duration-300 hover:opacity-60"
                style={{ color: 'rgba(249,247,244,0.2)' }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
