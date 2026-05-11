import { useState, useRef, useEffect } from 'react'
import emailjs from '@emailjs/browser'

const SERVICE_ID  = 'service_maqu3hv'
const TEMPLATE_ID = 'template_17qpgcl'
const PUBLIC_KEY  = 'vQWqFINnaP_tpFpPV'

emailjs.init({ publicKey: PUBLIC_KEY })

const SERVICES = [
  'Signature Stone Ritual — 90 min — €140',
  'Luminous Glow Facial — 60 min — €95',
  'Harmony Duo Ritual — 2 hr — €260',
  'Mineral Float Bath — 45 min — €75',
  'Restorative Sound Bath — 50 min — €85',
  'Deep Tissue Therapy — 75 min — €115',
]

const TIMES = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00']

const today = new Date().toISOString().split('T')[0]

const fieldCls = `
  w-full bg-transparent border-b px-0 py-3.5
  text-sm font-light
  focus:outline-none transition-colors duration-300
  min-h-[44px]
`.trim()

const selectCls = `
  w-full bg-transparent border-b px-0 py-3.5
  text-sm font-light appearance-none cursor-pointer
  focus:outline-none transition-colors duration-300
  min-h-[44px]
`.trim()

function ChevronDown() {
  return (
    <svg width="12" height="7" viewBox="0 0 12 7" fill="none" aria-hidden>
      <path d="M1 1L6 6L11 1" stroke="rgba(28,28,28,0.35)" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

function Notification({ status, onDismiss }) {
  if (status === 'idle' || status === 'loading') return null

  const isSuccess = status === 'success'

  return (
    <div
      role="alert"
      className="flex items-start gap-4 p-5 mb-8"
      style={{
        background:   isSuccess ? 'rgba(123,145,120,0.07)' : 'rgba(180,60,60,0.06)',
        border:       `1px solid ${isSuccess ? 'rgba(123,145,120,0.3)' : 'rgba(180,60,60,0.25)'}`,
        borderRadius: 2,
        animation:    'fadeSlideIn 0.4s cubic-bezier(0.16,1,0.3,1) both',
      }}
    >
      <div
        className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-0.5"
        style={{
          border:     `1px solid ${isSuccess ? 'rgba(123,145,120,0.4)' : 'rgba(180,60,60,0.35)'}`,
          background: isSuccess ? 'rgba(123,145,120,0.08)' : 'rgba(180,60,60,0.07)',
        }}
      >
        {isSuccess ? (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 7L5.5 10L11.5 4" stroke="#7b9178" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 3V7.5" stroke="#b43c3c" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="7" cy="10.5" r="0.75" fill="#b43c3c" />
          </svg>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p
          className="font-serif text-base font-light mb-1"
          style={{ color: isSuccess ? '#5a7a57' : '#a03030' }}
        >
          {isSuccess ? 'Request received' : 'Something went wrong'}
        </p>
        <p
          className="text-sm font-light"
          style={{ color: isSuccess ? 'rgba(28,28,28,0.55)' : 'rgba(28,28,28,0.45)' }}
        >
          {isSuccess
            ? 'We will confirm your appointment within 2 hours. Check your inbox.'
            : 'Please try again or reach us directly at info@serenityspa.com'}
        </p>
      </div>

      <button
        onClick={onDismiss}
        className="shrink-0 w-8 h-8 flex items-center justify-center opacity-30 hover:opacity-70 transition-opacity duration-200"
        aria-label="Dismiss"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M1 1L11 11M11 1L1 11" stroke="#1c1c1c" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}

export default function AppointmentForm() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (status !== 'idle') {
      const t = setTimeout(() => setStatus('idle'), 8000)
      return () => clearTimeout(t)
    }
  }, [status])

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('loading')
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current)
      setStatus('success')
      formRef.current.reset()
    } catch {
      setStatus('error')
    }
  }

  const borderColor  = 'rgba(28,28,28,0.14)'
  const focusBorder  = 'rgba(123,145,120,0.6)'
  const labelColor   = '#7a7772'
  const inputColor   = '#1c1c1c'
  const placeholderStyle = { color: 'rgba(28,28,28,0.3)' }

  return (
    <section id="appointment" className="py-32 px-8 bg-white">
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(-10px); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .field-input::placeholder { color: rgba(28,28,28,0.28); }
        .field-input:focus { border-color: rgba(123,145,120,0.55) !important; }
        .field-select:focus { border-color: rgba(123,145,120,0.55) !important; }
      `}</style>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Left col */}
          <div className="reveal">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-px" style={{ background: 'rgba(28,28,28,0.2)' }} />
              <span
                className="text-xs tracking-widest uppercase font-light"
                style={{ letterSpacing: '0.22em', color: '#7a7772' }}
              >
                Reservations
              </span>
            </div>
            <h2
              className="font-serif font-bold mb-6"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', letterSpacing: '-0.02em', lineHeight: 1.1, color: '#1c1c1c' }}
            >
              Reserve Your<br />
              <em style={{ color: '#7b9178', fontStyle: 'italic' }}>Treatment</em>
            </h2>
            <p className="text-sm font-light leading-relaxed mb-14 max-w-sm" style={{ color: '#7a7772', lineHeight: 1.85 }}>
              Complete the form and we will confirm your appointment within 2 hours. Cancellations accepted up to 24 hours prior.
            </p>
            <div className="flex flex-col gap-8">
              {[
                {
                  title: 'Complimentary Thermal Circuit',
                  desc:  'Steam room, infrared sauna, and cold plunge — included with every booking as the foundation of your treatment.',
                },
                {
                  title: 'Bespoke Botanical Consultation',
                  desc:  'A personalised organic blend is prepared for you on the day. Unused portions are yours to take home.',
                },
                {
                  title: 'Private Suite Guaranteed',
                  desc:  'Total seclusion from arrival to departure. Your soundscape, your environment, yours alone.',
                },
              ].map(b => (
                <div key={b.title} className="flex items-start gap-4">
                  <span className="mt-1 text-xs shrink-0" style={{ color: '#7b9178' }} aria-hidden>◆</span>
                  <div>
                    <p className="font-serif font-bold mb-1.5" style={{ fontSize: '1rem', color: '#1c1c1c', letterSpacing: '-0.01em' }}>
                      {b.title}
                    </p>
                    <p className="text-sm font-light" style={{ color: '#7a7772', lineHeight: 1.85 }}>
                      {b.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right col — form card */}
          <div
            className="reveal reveal-d1 p-8 md:p-12"
            style={{
              background:   '#f7f4f0',
              border:       '1px solid rgba(28,28,28,0.07)',
              borderRadius: 2,
            }}
          >
            <Notification status={status} onDismiss={() => setStatus('idle')} />

            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">

                {/* Full Name */}
                <div>
                  <label
                    className="block text-xs tracking-widest uppercase mb-2 font-light"
                    style={{ letterSpacing: '0.16em', color: labelColor }}
                  >
                    Full Name <span style={{ color: '#7b9178' }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="from_name"
                    required
                    placeholder="Your name"
                    className={`${fieldCls} field-input`}
                    style={{ borderBottomColor: borderColor, color: inputColor }}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    className="block text-xs tracking-widest uppercase mb-2 font-light"
                    style={{ letterSpacing: '0.16em', color: labelColor }}
                  >
                    Email <span style={{ color: '#7b9178' }}>*</span>
                  </label>
                  <input
                    type="email"
                    name="from_email"
                    required
                    placeholder="your@email.com"
                    className={`${fieldCls} field-input`}
                    style={{ borderBottomColor: borderColor, color: inputColor }}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    className="block text-xs tracking-widest uppercase mb-2 font-light"
                    style={{ letterSpacing: '0.16em', color: labelColor }}
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+1 (000) 000-0000"
                    className={`${fieldCls} field-input`}
                    style={{ borderBottomColor: borderColor, color: inputColor }}
                  />
                </div>

                {/* Service */}
                <div className="relative">
                  <label
                    className="block text-xs tracking-widest uppercase mb-2 font-light"
                    style={{ letterSpacing: '0.16em', color: labelColor }}
                  >
                    Service <span style={{ color: '#7b9178' }}>*</span>
                  </label>
                  <select
                    name="service"
                    required
                    defaultValue=""
                    className={`${selectCls} field-select`}
                    style={{ borderBottomColor: borderColor, color: inputColor, background: 'transparent' }}
                  >
                    <option value="" disabled style={{ color: '#aaa' }}>Select treatment</option>
                    {SERVICES.map(s => (
                      <option key={s} value={s} style={{ background: '#f7f4f0', color: '#1c1c1c' }}>{s}</option>
                    ))}
                  </select>
                  <div className="absolute right-0 bottom-4 pointer-events-none"><ChevronDown /></div>
                </div>

                {/* Date */}
                <div>
                  <label
                    className="block text-xs tracking-widest uppercase mb-2 font-light"
                    style={{ letterSpacing: '0.16em', color: labelColor }}
                  >
                    Preferred Date <span style={{ color: '#7b9178' }}>*</span>
                  </label>
                  <input
                    type="date"
                    name="date"
                    min={today}
                    required
                    className={`${fieldCls} field-input`}
                    style={{ borderBottomColor: borderColor, color: inputColor, colorScheme: 'light' }}
                  />
                </div>

                {/* Time */}
                <div className="relative">
                  <label
                    className="block text-xs tracking-widest uppercase mb-2 font-light"
                    style={{ letterSpacing: '0.16em', color: labelColor }}
                  >
                    Preferred Time <span style={{ color: '#7b9178' }}>*</span>
                  </label>
                  <select
                    name="time"
                    required
                    defaultValue=""
                    className={`${selectCls} field-select`}
                    style={{ borderBottomColor: borderColor, color: inputColor, background: 'transparent' }}
                  >
                    <option value="" disabled style={{ color: '#aaa' }}>Select time</option>
                    {TIMES.map(t => (
                      <option key={t} value={t} style={{ background: '#f7f4f0', color: '#1c1c1c' }}>{t}</option>
                    ))}
                  </select>
                  <div className="absolute right-0 bottom-4 pointer-events-none"><ChevronDown /></div>
                </div>

                {/* Notes */}
                <div className="sm:col-span-2">
                  <label
                    className="block text-xs tracking-widest uppercase mb-2 font-light"
                    style={{ letterSpacing: '0.16em', color: labelColor }}
                  >
                    Notes
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    placeholder="Allergies, health conditions, or special requests…"
                    className={`${fieldCls} field-input`}
                    style={{ resize: 'none', borderBottom: `1px solid ${borderColor}`, color: inputColor }}
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="relative mt-10 w-full overflow-hidden group btn-ghost"
                style={{
                  minHeight:  56,
                  cursor:     status === 'loading' ? 'not-allowed' : 'pointer',
                  opacity:    status === 'loading' ? 0.6 : 1,
                  transition: 'opacity 0.3s, color 0.35s cubic-bezier(0.4,0,0.2,1)',
                }}
              >
                <span
                  className="relative z-10 flex items-center justify-center gap-3 text-xs font-light tracking-widest uppercase"
                  style={{ letterSpacing: '0.18em' }}
                >
                  {status === 'loading' ? (
                    <>
                      <svg
                        width="14" height="14" viewBox="0 0 14 14" fill="none"
                        style={{ animation: 'spin 0.9s linear infinite', display: 'inline-block', verticalAlign: 'middle', marginRight: 8 }}
                      >
                        <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.4" strokeDasharray="22" strokeDashoffset="8" strokeLinecap="round" />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    'Request Appointment'
                  )}
                </span>
              </button>

              <p className="mt-4 text-center text-xs font-light" style={{ color: '#b0aca5' }}>
                No payment required at this stage
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
