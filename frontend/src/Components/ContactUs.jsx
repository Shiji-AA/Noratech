import { useState } from 'react'

const CONTACT_INFO = [
  {
    icon: '📞',
    label: 'Phone / WhatsApp',
    value: '+91 8594096930',
    href: 'tel:8594096930',
    sub: 'Mon – Sat, 9 AM – 8 PM',
  },
  {
    icon: '✉️',
    label: 'Email Address',
    value: 'jereezkc@gmail.com',
    href: 'mailto:jereezkc@gmail.com',
    sub: 'We reply within 24 hours',
  },
  {
    icon: '📍',
    label: 'Shop Address',
    value: 'Noratech Total IT Solutions',
    sub: 'South Kalamassery, Old NH Road, Kalamassery, Kerala',
    href: 'https://maps.google.com/?q=South+Kalamassery+Old+NH+Road',
  },
  {
    icon: '🕐',
    label: 'Business Hours',
    value: 'Mon – Sat: 9:00 AM – 8:00 PM',
    sub: 'Sunday: By Appointment',
    href: null,
  },
]

export default function ContactUs() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Build WhatsApp message
    const msg = `Hello Noratech!%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0AService: ${form.service}%0AMessage: ${form.message}`
    window.open(`https://wa.me/918594096930?text=${msg}`, '_blank')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ name: '', phone: '', email: '', service: '', message: '' })
  }

  return (
    <div style={{ paddingTop: '80px' }}>

      {/* ── Page Header ── */}
      <section style={{
        background: 'linear-gradient(135deg, #0d1630 0%, #080d1a 100%)',
        padding: '70px 24px 60px',
        textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div className="grid-bg" />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-tag">Get In Touch</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem,5vw,3rem)' }}>
            Contact <span>Us</span>
          </h1>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Have a question or need a service? Reach out to us — we're here to help!
          </p>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section style={{ padding: '80px 24px', background: '#0b1120' }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto',
          display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '60px',
        }}>

          {/* ── Left: Contact Info ── */}
          <div>
            <h2 style={{
              fontFamily: 'Rajdhani,sans-serif', fontWeight: 700,
              fontSize: '1.8rem', color: '#eef2ff', marginBottom: '8px',
            }}>
              We'd Love to Hear From You
            </h2>
            <p style={{ fontSize: '0.88rem', color: '#9aaac8', marginBottom: '36px', lineHeight: 1.7 }}>
              Visit our shop, call, WhatsApp, or email us. Our team is ready to assist you
              with any service you need.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {CONTACT_INFO.map((c, i) => (
                <div key={i} style={{
                  background: 'rgba(20,31,51,0.9)',
                  border: '1px solid rgba(255,123,44,0.14)',
                  borderRadius: '12px', padding: '20px 24px',
                  display: 'flex', gap: '16px', alignItems: 'flex-start',
                  transition: 'all 0.25s',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,123,44,0.35)'
                    e.currentTarget.style.transform = 'translateX(4px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,123,44,0.14)'
                    e.currentTarget.style.transform = 'translateX(0)'
                  }}
                >
                  <div style={{
                    width: '46px', height: '46px', borderRadius: '10px', flexShrink: 0,
                    background: 'rgba(255,123,44,0.1)',
                    border: '1px solid rgba(255,123,44,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.3rem',
                  }}>
                    {c.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.68rem', color: '#5a6a8a', textTransform: 'uppercase', letterSpacing: '1.2px', marginBottom: '4px' }}>
                      {c.label}
                    </div>
                    {c.href ? (
                      <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        style={{ fontSize: '0.95rem', color: '#ff7b2c', fontWeight: 600, textDecoration: 'none', display: 'block', marginBottom: '2px' }}>
                        {c.value}
                      </a>
                    ) : (
                      <div style={{ fontSize: '0.95rem', color: '#eef2ff', fontWeight: 600, marginBottom: '2px' }}>{c.value}</div>
                    )}
                    <div style={{ fontSize: '0.78rem', color: '#9aaac8' }}>{c.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp Quick Button */}
            <a
              href="https://wa.me/918594096930"
              target="_blank" rel="noreferrer"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: '10px', marginTop: '24px',
                background: 'linear-gradient(135deg, #25d366, #1da851)',
                color: '#fff', padding: '15px 28px', borderRadius: '10px',
                fontFamily: 'Poppins,sans-serif', fontWeight: 600, fontSize: '0.92rem',
                textDecoration: 'none',
                boxShadow: '0 6px 24px rgba(37,211,102,0.3)',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>

          {/* ── Right: Contact Form ── */}
          <div style={{
            background: 'rgba(20,31,51,0.9)',
            border: '1px solid rgba(255,123,44,0.15)',
            borderRadius: '20px', padding: '40px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          }}>
            <h3 style={{
              fontFamily: 'Rajdhani,sans-serif', fontWeight: 700,
              fontSize: '1.5rem', color: '#eef2ff', marginBottom: '8px',
            }}>
              Send Us a Message
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#9aaac8', marginBottom: '28px' }}>
              Fill in the details below. We'll reach out to you via WhatsApp!
            </p>

            {submitted && (
              <div style={{
                background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)',
                borderRadius: '10px', padding: '14px 20px', marginBottom: '24px',
                color: '#10b981', fontSize: '0.88rem', fontWeight: 500,
                display: 'flex', alignItems: 'center', gap: '10px',
              }}>
                ✅ Message sent! We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* Name + Phone */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '0.72rem', color: '#9aaac8', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>
                    Full Name *
                  </label>
                  <input
                    name="name" value={form.name} onChange={handleChange} required
                    placeholder="Your name"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = '#ff7b2c'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,123,44,0.2)'}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.72rem', color: '#9aaac8', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>
                    Phone Number *
                  </label>
                  <input
                    name="phone" value={form.phone} onChange={handleChange} required
                    placeholder="+91 XXXXX XXXXX" type="tel"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = '#ff7b2c'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,123,44,0.2)'}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label style={{ fontSize: '0.72rem', color: '#9aaac8', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>
                  Email Address
                </label>
                <input
                  name="email" value={form.email} onChange={handleChange}
                  placeholder="your@email.com" type="email"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#ff7b2c'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,123,44,0.2)'}
                />
              </div>

              {/* Service */}
              <div>
                <label style={{ fontSize: '0.72rem', color: '#9aaac8', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>
                  Service Required *
                </label>
                <select
                  name="service" value={form.service} onChange={handleChange} required
                  style={{ ...inputStyle, appearance: 'none' }}
                  onFocus={e => e.target.style.borderColor = '#ff7b2c'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,123,44,0.2)'}
                >
                  <option value="">Select a service...</option>
                  <option value="Passport Services">Passport Services</option>
                  <option value="Aadhaar Update">Aadhaar Update</option>
                  <option value="PF Services">PF Services</option>
                  <option value="Driving Licence">Driving Licence Renewal</option>
                  <option value="Money Transfer">Money Transfer</option>
                  <option value="Vehicle Insurance">Vehicle Insurance</option>
                  <option value="Laptop/Desktop Repair">Laptop / Desktop Repair</option>
                  <option value="Printing Services">Printing Services</option>
                  <option value="Resume Writing">Resume Writing</option>
                  <option value="Second-hand Device">Second-hand Device</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label style={{ fontSize: '0.72rem', color: '#9aaac8', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>
                  Message
                </label>
                <textarea
                  name="message" value={form.message} onChange={handleChange}
                  placeholder="Tell us more about what you need..."
                  rows={4}
                  style={{ ...inputStyle, resize: 'vertical', minHeight: '100px' }}
                  onFocus={e => e.target.style.borderColor = '#ff7b2c'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,123,44,0.2)'}
                />
              </div>

              <button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg,#ff7b2c,#00d4c8)',
                  color: '#fff', fontFamily: 'Poppins,sans-serif', fontWeight: 600,
                  fontSize: '0.95rem', padding: '15px', borderRadius: '10px',
                  border: 'none', cursor: 'pointer',
                  boxShadow: '0 6px 24px rgba(255,123,44,0.3)',
                  transition: 'all 0.25s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 10px 32px rgba(255,123,44,0.45)' }}
                onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 6px 24px rgba(255,123,44,0.3)' }}
              >
                📨 Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── Map Embed ── */}
      <section style={{ padding: '0 24px 80px', background: '#0b1120' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            borderRadius: '20px', overflow: 'hidden',
            border: '1px solid rgba(255,123,44,0.15)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          }}>
            <iframe
              title="Noratech Location"
              src="https://maps.google.com/maps?q=South+Kalamassery,+Old+NH+Road,+Kalamassery,+Kerala&output=embed"
              width="100%" height="380"
              style={{ border: 'none', display: 'block', filter: 'invert(90%) hue-rotate(180deg)' }}
              allowFullScreen loading="lazy"
            />
          </div>
        </div>
      </section>

    </div>
  )
}

const inputStyle = {
  width: '100%', background: 'rgba(8,13,26,0.8)',
  border: '1px solid rgba(255,123,44,0.2)',
  borderRadius: '8px', padding: '12px 16px',
  color: '#eef2ff', fontSize: '0.88rem',
  fontFamily: 'Poppins,sans-serif',
  outline: 'none', transition: 'border-color 0.2s',
  boxSizing: 'border-box',
}
