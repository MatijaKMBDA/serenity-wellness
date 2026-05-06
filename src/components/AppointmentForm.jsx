import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'

const SERVICES = [
  'Signature Stone Ritual — 90 min — €140',
  'Luminous Glow Facial — 60 min — €95',
  'Harmony Duo Ritual — 2 hr — €260',
  'Mineral Float Bath — 45 min — €75',
  'Restorative Sound Bath — 50 min — €85',
  'Deep Tissue Therapy — 75 min — €115',
]

const TIMES = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00']

// Replace with your EmailJS credentials
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'

const inputCls = `
  w-full bg-transparent border-b border-cream/15 px-0 py-3.5
  text-cream/80 placeholder-cream/25 text-sm font-light
  focus:outline-none focus:border-gold/60 transition-colors duration-300
  min-h-[44px]
`.trim()

const selectCls = `
  w-full bg-transparent border-b border-cream/15 px-0 py-3.5
  text-cream/80 text-sm font-light appearance-none cursor-pointer
  focus:outline-none focus:border-gold/60 transition-colors duration-300
  min-h-[44px]
`.trim()

export default function AppointmentForm() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [form, setForm] = useState({
    name: '', email: '', phone: '', service: '', date: '', time: '', notes: '',
  })

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.service || !form.date || !form.time) return

    setStatus('loading')
    try {
      emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY })
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name:    form.name,
        from_email:   form.email,
        phone:        form.phone,
        service:      form.service,
        date:         form.date,
        time:         form.time,
        notes:        form.notes || '—',
      })
      setStatus('success')
      setForm({ name: '', email: '', phone: '', service: '', date: '', time: '', notes: '' })
    } catch {
      setStatus('error')
    }
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <section id="appointment" className="py-32 px-6" style={{ background: '#0A1810' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <div className="reveal">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-px bg-gold/40" />
              <span className="text-gold/70 text-xs tracking-widest uppercase font-light" style={{ letterSpacing: '0.22em' }}>
                Reservations
              </span>
            </div>
            <h2
              className="font-serif font-light text-cream mb-6"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}
            >
              Reserve Your<br />
              <em style={{ color: '#C4973A', fontStyle: 'italic' }}>Treatment</em>
            </h2>
            <p className="text-cream/45 font-light leading-relaxed text-base mb-12 max-w-sm">
              Complete the form and we will confirm your appointment within 2 hours. Cancellations accepted up to 24 hours prior.
            </p>

            <div className="flex flex-col gap-5">
              {[
                { icon: '○', text: 'Complimentary thermal circuit with every booking' },
                { icon: '○', text: 'Organic product consultation included' },
                { icon: '○', text: 'Private suite guaranteed' },
              ].map(item => (
                <div key={item.text} className="flex items-start gap-3">
                  <span className="text-gold/50 mt-0.5 text-xs">◆</span>
                  <span className="text-cream/40 text-sm font-light">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div
            className="reveal reveal-d1 p-8 md:p-12"
            style={{
              background: 'rgba(255,255,255,0.018)',
              border: '1px solid rgba(196,151,58,0.12)',
              borderRadius: 2,
            }}
          >
            {status === 'success' ? (
              <div className="text-center py-12">
                <div className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center mx-auto mb-6">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4 10L8 14L16 6" stroke="#C4973A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl text-cream font-light mb-3">Thank you</h3>
                <p className="text-cream/45 font-light text-sm">
                  Your request has been received. We'll confirm within 2 hours.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-gold/60 hover:text-gold text-xs tracking-widest uppercase font-light transition-colors duration-300"
                  style={{ letterSpacing: '0.16em' }}
                >
                  Book Another
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
                  <div>
                    <label className="block text-cream/35 text-xs tracking-widest uppercase mb-2 font-light" style={{ letterSpacing: '0.16em' }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label className="block text-cream/35 text-xs tracking-widest uppercase mb-2 font-light" style={{ letterSpacing: '0.16em' }}>
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label className="block text-cream/35 text-xs tracking-widest uppercase mb-2 font-light" style={{ letterSpacing: '0.16em' }}>
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+1 (000) 000-0000"
                      className={inputCls}
                    />
                  </div>

                  <div className="relative">
                    <label className="block text-cream/35 text-xs tracking-widest uppercase mb-2 font-light" style={{ letterSpacing: '0.16em' }}>
                      Service *
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      required
                      className={selectCls}
                      style={{ background: '#0A1810' }}
                    >
                      <option value="" disabled style={{ color: '#555' }}>Select treatment</option>
                      {SERVICES.map(s => (
                        <option key={s} value={s} style={{ background: '#0D2219', color: '#F5EDD8' }}>{s}</option>
                      ))}
                    </select>
                    <div className="absolute right-0 bottom-4 pointer-events-none">
                      <svg width="12" height="7" viewBox="0 0 12 7" fill="none">
                        <path d="M1 1L6 6L11 1" stroke="rgba(196,151,58,0.5)" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>

                  <div>
                    <label className="block text-cream/35 text-xs tracking-widest uppercase mb-2 font-light" style={{ letterSpacing: '0.16em' }}>
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      min={today}
                      required
                      className={inputCls}
                      style={{ colorScheme: 'dark' }}
                    />
                  </div>

                  <div className="relative">
                    <label className="block text-cream/35 text-xs tracking-widest uppercase mb-2 font-light" style={{ letterSpacing: '0.16em' }}>
                      Preferred Time *
                    </label>
                    <select
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      required
                      className={selectCls}
                      style={{ background: '#0A1810' }}
                    >
                      <option value="" disabled style={{ color: '#555' }}>Select time</option>
                      {TIMES.map(t => (
                        <option key={t} value={t} style={{ background: '#0D2219', color: '#F5EDD8' }}>{t}</option>
                      ))}
                    </select>
                    <div className="absolute right-0 bottom-4 pointer-events-none">
                      <svg width="12" height="7" viewBox="0 0 12 7" fill="none">
                        <path d="M1 1L6 6L11 1" stroke="rgba(196,151,58,0.5)" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-cream/35 text-xs tracking-widest uppercase mb-2 font-light" style={{ letterSpacing: '0.16em' }}>
                      Notes
                    </label>
                    <textarea
                      name="notes"
                      value={form.notes}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Allergies, health conditions, or special requests..."
                      className={inputCls}
                      style={{ resize: 'none', borderBottom: '1px solid rgba(245,237,216,0.15)' }}
                    />
                  </div>
                </div>

                {status === 'error' && (
                  <p className="mt-4 text-red-400/70 text-xs font-light">
                    Something went wrong. Please try again or contact us directly.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-fill mt-10 w-full py-4 border border-gold/50 text-gold/80 hover:text-charcoal font-light tracking-widest uppercase text-xs transition-colors duration-400 disabled:opacity-40"
                  style={{ letterSpacing: '0.16em', minHeight: '52px' }}
                >
                  {status === 'loading' ? 'Sending...' : 'Request Appointment'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
