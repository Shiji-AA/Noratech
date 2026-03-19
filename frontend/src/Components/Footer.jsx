export default function Footer({ setCurrentPage }) {
  const year = new Date().getFullYear()

  const quickLinks = [
    { label: 'Home',      page: 'home' },
    { label: 'Services',  page: 'services' },
    { label: 'About Us',  page: 'about' },
    { label: 'Contact',   page: 'contact' },
  ]

  const topServices = [
    'Passport Services',
    'Aadhaar Update',
    'PF Services',
    'Driving Licence',
    'Vehicle Insurance',
    'Laptop Repair',
    'Color Printing',
    'Money Transfer',
    'Resume Writing',
    'Second-hand Devices',
  ]

  return (
    <footer style={{
      background: 'linear-gradient(180deg, #0d1630 0%, #060b16 100%)',
      borderTop: '1px solid rgba(255,123,44,0.12)',
    }}>
      {/* ── Main Footer ── */}
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        padding: '72px 24px 40px',
        display: 'grid',
        gridTemplateColumns: '1.4fr 1fr 1fr 1.2fr',
        gap: '48px',
      }}>

        {/* ── Col 1: Brand ── */}
        <div>
          {/* Logo */}
          <button
            onClick={() => setCurrentPage('home')}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '12px', padding: 0,
              marginBottom: '20px',
            }}
          >
            <svg width="44" height="44" viewBox="0 0 42 42" fill="none">
              <defs>
                <linearGradient id="fgl1" x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ff7b2c"/>
                  <stop offset="100%" stopColor="#00d4c8"/>
                </linearGradient>
              </defs>
              <polygon points="21,2 38,11.5 38,30.5 21,40 4,30.5 4,11.5"
                fill="url(#fgl1)" opacity="0.15" stroke="url(#fgl1)" strokeWidth="1.5"/>
              <text x="8" y="29" fontFamily="Rajdhani,sans-serif" fontWeight="700"
                fontSize="20" fill="url(#fgl1)" letterSpacing="-1">NT</text>
              <circle cx="4"  cy="11.5" r="2" fill="#ff7b2c"/>
              <circle cx="38" cy="11.5" r="2" fill="#ff7b2c"/>
              <circle cx="38" cy="30.5" r="2" fill="#ff6b2b"/>
            </svg>
            <div style={{ textAlign: 'left', lineHeight: 1.1 }}>
              <div style={{ fontFamily:'Rajdhani,sans-serif', fontWeight:700, fontSize:'1.25rem', color:'#eef2ff', letterSpacing:'1px' }}>
                NORA<span style={{ color:'#ff7b2c' }}>TECH</span>
              </div>
              <div style={{ fontSize:'0.52rem', color:'#5a6a8a', letterSpacing:'2px', textTransform:'uppercase', fontFamily:'Poppins,sans-serif' }}>
                Total IT Solutions
              </div>
            </div>
          </button>

          <p style={{ fontSize: '0.82rem', color: '#9aaac8', lineHeight: 1.8, marginBottom: '24px' }}>
            Your one-stop IT solutions hub in South Kalamassery. From government
            e-services to device repairs, we handle it all with speed and reliability.
          </p>

          {/* Social / Contact quick pills */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <a href="tel:8594096930" style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              color: '#9aaac8', textDecoration: 'none', fontSize: '0.82rem',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.color = '#ff7b2c'}
              onMouseLeave={e => e.currentTarget.style.color = '#8899bb'}
            >
              <span style={{ fontSize: '1rem' }}>📞</span> +91 8594096930
            </a>
            <a href="mailto:jereezkc@gmail.com" style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              color: '#9aaac8', textDecoration: 'none', fontSize: '0.82rem',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.color = '#ff7b2c'}
              onMouseLeave={e => e.currentTarget.style.color = '#8899bb'}
            >
              <span style={{ fontSize: '1rem' }}>✉️</span> jereezkc@gmail.com
            </a>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#9aaac8', fontSize: '0.82rem' }}>
              <span style={{ fontSize: '1rem', flexShrink: 0 }}>📍</span>
              <span>South Kalamassery, Old NH Road, Kerala</span>
            </div>
          </div>
        </div>

        {/* ── Col 2: Quick Links ── */}
        <div>
          <h4 style={{
            fontFamily: 'Rajdhani,sans-serif', fontWeight: 700,
            fontSize: '1rem', color: '#eef2ff', marginBottom: '20px',
            textTransform: 'uppercase', letterSpacing: '1.5px',
          }}>
            Quick Links
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {quickLinks.map(link => (
              <li key={link.page}>
                <button
                  onClick={() => setCurrentPage(link.page)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: '#9aaac8', fontFamily: 'Poppins,sans-serif',
                    fontSize: '0.85rem', padding: 0, textAlign: 'left',
                    transition: 'color 0.2s',
                    display: 'flex', alignItems: 'center', gap: '8px',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#ff7b2c'}
                  onMouseLeave={e => e.currentTarget.style.color = '#8899bb'}
                >
                  <span style={{ color: '#ff7b2c', fontSize: '0.6rem' }}>▶</span> {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Col 3: Top Services ── */}
        <div>
          <h4 style={{
            fontFamily: 'Rajdhani,sans-serif', fontWeight: 700,
            fontSize: '1rem', color: '#eef2ff', marginBottom: '20px',
            textTransform: 'uppercase', letterSpacing: '1.5px',
          }}>
            Top Services
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {topServices.map(svc => (
              <li key={svc}>
                <button
                  onClick={() => setCurrentPage('services')}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: '#9aaac8', fontFamily: 'Poppins,sans-serif',
                    fontSize: '0.82rem', padding: 0, textAlign: 'left',
                    transition: 'color 0.2s',
                    display: 'flex', alignItems: 'center', gap: '8px',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#ff7b2c'}
                  onMouseLeave={e => e.currentTarget.style.color = '#8899bb'}
                >
                  <span style={{ color: '#ff7b2c', fontSize: '0.6rem' }}>▶</span> {svc}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Col 4: Business Hours ── */}
        <div>
          <h4 style={{
            fontFamily: 'Rajdhani,sans-serif', fontWeight: 700,
            fontSize: '1rem', color: '#eef2ff', marginBottom: '20px',
            textTransform: 'uppercase', letterSpacing: '1.5px',
          }}>
            Business Hours
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
            {[
              { day: 'Monday – Friday', time: '9:00 AM – 8:00 PM', open: true },
              { day: 'Saturday',        time: '9:00 AM – 7:00 PM', open: true },
              { day: 'Sunday',          time: 'By Appointment',    open: false },
            ].map(h => (
              <div key={h.day} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                fontSize: '0.78rem', padding: '8px 0',
                borderBottom: '1px solid rgba(255,123,44,0.06)',
              }}>
                <span style={{ color: '#9aaac8' }}>{h.day}</span>
                <span style={{
                  color: h.open ? '#ff7b2c' : '#ff6b2b',
                  fontWeight: 500,
                }}>{h.time}</span>
              </div>
            ))}
          </div>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/918594096930"
            target="_blank" rel="noreferrer"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: '8px',
              background: 'rgba(37,211,102,0.1)',
              border: '1px solid rgba(37,211,102,0.3)',
              color: '#25d366', padding: '12px 20px', borderRadius: '8px',
              fontFamily: 'Poppins,sans-serif', fontWeight: 600, fontSize: '0.82rem',
              textDecoration: 'none', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background='rgba(37,211,102,0.18)'; e.currentTarget.style.borderColor='rgba(37,211,102,0.5)' }}
            onMouseLeave={e => { e.currentTarget.style.background='rgba(37,211,102,0.1)'; e.currentTarget.style.borderColor='rgba(37,211,102,0.3)' }}
          >
            💬 WhatsApp Us Now
          </a>
        </div>
      </div>

      {/* ── Divider ── */}
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        borderTop: '1px solid rgba(255,123,44,0.08)',
      }}/>

      {/* ── Bottom Bar ── */}
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        padding: '20px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '12px',
      }}>
        <p style={{ fontSize: '0.75rem', color: '#5a6a8a' }}>
          © {year} Noratech Total IT Solutions. All rights reserved. | Owner: Jereez KC
        </p>
        <p style={{ fontSize: '0.75rem', color: '#5a6a8a' }}>
          South Kalamassery, Old NH Road, Kerala, India
        </p>
      </div>

      {/* Mobile responsive */}
      <style>{`
        @media (max-width: 900px) {
          footer > div:first-child > div:first-child {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 560px) {
          footer > div:first-child > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  )
}
