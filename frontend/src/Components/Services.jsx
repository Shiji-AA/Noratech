import { useState } from 'react'

const SERVICE_CATEGORIES = [
  {
    id: 'eseva',
    category: 'E-Seva & Government Services',
    icon: '🏛️',
    color: '#ff7b2c',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80',
    services: [
      { name: 'Passport Application & Renewal',  icon: '🛂', desc: 'Apply for new passport or renew existing one with expert guidance.' },
      { name: 'Aadhaar Update & Enrolment',       icon: '🪪', desc: 'Address update, mobile linking, biometric correction and new enrolment.' },
      { name: 'PF (EPF) Services',                icon: '💼', desc: 'PF withdrawal, transfer, balance check and claim assistance.' },
      { name: 'Driving Licence Renewal',          icon: '🚗', desc: 'Renewal, address change, duplicate licence applications.' },
      { name: 'Income Certificate / Caste Cert.',  icon: '📋', desc: 'Apply for income, caste, residence and other government certificates.' },
      { name: 'Ration Card Services',             icon: '📇', desc: 'New ration card application, corrections and updates.' },
    ],
  },
  {
    id: 'financial',
    category: 'Financial & Insurance Services',
    icon: '💰',
    color: '#ff6b2b',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80',
    services: [
      { name: 'Money Transfer',                  icon: '💸', desc: 'NEFT/IMPS/UPI-based fast and secure money transfers pan-India.' },
      { name: 'Motor Vehicle Insurance',         icon: '🚙', desc: 'Two-wheeler and four-wheeler insurance at best rates.' },
      { name: 'Health Insurance',                icon: '🏥', desc: 'Individual and family floater health insurance plans.' },
      { name: 'Life Insurance',                  icon: '🛡️', desc: 'Term plans and life cover assistance and advisory.' },
      { name: 'Bill Payments',                   icon: '📱', desc: 'Mobile recharge, electricity and utility bill payments.' },
      { name: 'Bank Account Assistance',         icon: '🏦', desc: 'Help with account opening, KYC and related services.' },
    ],
  },
  {
    id: 'print',
    category: 'Printing & Documentation',
    icon: '🖨️',
    color: '#8b5cf6',
    image: 'https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?w=600&q=80',
    services: [
      { name: 'Color Printing',                  icon: '🎨', desc: 'High-quality color printing for documents, photos, and banners.' },
      { name: 'Photostat / Xerox',               icon: '📄', desc: 'Fast black & white and colour photostat services.' },
      { name: 'Resume / CV Writing',             icon: '📝', desc: 'Professional resume design and writing to land your dream job.' },
      { name: 'ID Card Printing',                icon: '🪪', desc: 'Custom ID cards for offices, schools and organisations.' },
      { name: 'Lamination',                      icon: '📦', desc: 'Document lamination for certificates and important papers.' },
      { name: 'Spiral Binding',                  icon: '📚', desc: 'Binding services for reports, projects and presentations.' },
    ],
  },
  {
    id: 'repair',
    category: 'Laptop & Desktop Repair',
    icon: '🔧',
    color: '#10b981',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80',
    services: [
      { name: 'Keyboard Replacement',            icon: '⌨️', desc: 'Laptop keyboard key replacement and full keyboard swap.' },
      { name: 'Battery Replacement',             icon: '🔋', desc: 'Genuine laptop batteries for all major brands.' },
      { name: 'Screen / Display Repair',         icon: '🖥️', desc: 'Cracked or dead screen replacement and repair.' },
      { name: 'OS Installation & Formatting',    icon: '💿', desc: 'Windows, Linux installation, formatting and data backup.' },
      { name: 'Virus & Malware Removal',         icon: '🛡️', desc: 'Complete virus removal and antivirus setup.' },
      { name: 'Hardware Upgrades (RAM / SSD)',   icon: '🔌', desc: 'Upgrade RAM, install SSD for faster performance.' },
    ],
  },
  {
    id: 'secondhand',
    category: 'Second-Hand Selling',
    icon: '♻️',
    color: '#f59e0b',
    image: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=600&q=80',
    services: [
      { name: 'Used Laptops',                    icon: '💻', desc: 'Refurbished and tested second-hand laptops at great prices.' },
      { name: 'Used Desktops',                   icon: '🖥️', desc: 'Desktop PCs, monitors, and accessories at affordable rates.' },
      { name: 'Used Mobiles',                    icon: '📱', desc: 'Verified used smartphones with warranty.' },
      { name: 'Used Printers',                   icon: '🖨️', desc: 'Refurbished printers and scanners.' },
      { name: 'Computer Accessories',            icon: '🖱️', desc: 'Mouse, keyboards, headsets and other peripherals.' },
      { name: 'Sell Your Device',                icon: '💰', desc: 'Get the best value for your old devices. We buy used tech.' },
    ],
  },
]

export default function Services({ setCurrentPage }) {
  const [activeTab, setActiveTab] = useState('eseva')

  const activeCategory = SERVICE_CATEGORIES.find(c => c.id === activeTab)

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
          <span className="section-tag">Our Offerings</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem,5vw,3rem)' }}>
            All <span>Services</span>
          </h1>
          <p className="section-subtitle" style={{ margin: '0 auto', maxWidth: '520px' }}>
            Noratech offers 50+ services spanning government e-seva, financial services,
            printing, repairs, and second-hand devices.
          </p>
        </div>
      </section>

      {/* ── Category Tabs ── */}
      <section style={{ background: '#0b1120', padding: '0 24px', position: 'sticky', top: '70px', zIndex: 100 }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto',
          display: 'flex', gap: '4px', overflowX: 'auto',
          borderBottom: '1px solid rgba(255,123,44,0.12)',
          padding: '0', scrollbarWidth: 'none',
        }}>
          {SERVICE_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              style={{
                background: activeTab === cat.id ? 'rgba(255,123,44,0.1)' : 'transparent',
                border: 'none', borderBottom: activeTab === cat.id ? `2px solid ${cat.color}` : '2px solid transparent',
                color: activeTab === cat.id ? '#f0f4ff' : '#8899bb',
                fontFamily: 'Poppins,sans-serif', fontWeight: 500,
                fontSize: '0.8rem', padding: '16px 18px', cursor: 'pointer',
                whiteSpace: 'nowrap', transition: 'all 0.2s',
              }}
            >
              {cat.icon} {cat.category.split(' ')[0]}
            </button>
          ))}
        </div>
      </section>

      {/* ── Active Category ── */}
      {activeCategory && (
        <section style={{ padding: '60px 24px', background: '#0b1120' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

            {/* Category Header */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr auto', gap: '40px',
              alignItems: 'center', marginBottom: '48px',
            }}>
              <div>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  background: `rgba(${activeCategory.color === '#ff7b2c' ? '0,200,232' : activeCategory.color === '#ff6b2b' ? '255,107,43' : activeCategory.color === '#8b5cf6' ? '139,92,246' : activeCategory.color === '#10b981' ? '16,185,129' : '245,158,11'},0.1)`,
                  border: `1px solid ${activeCategory.color}40`,
                  borderRadius: '50px', padding: '5px 16px', marginBottom: '12px',
                }}>
                  <span style={{ fontSize: '1.1rem' }}>{activeCategory.icon}</span>
                  <span style={{ fontSize: '0.72rem', color: activeCategory.color, fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                    {activeCategory.category}
                  </span>
                </div>
                <h2 style={{
                  fontFamily: 'Rajdhani,sans-serif', fontWeight: 700,
                  fontSize: 'clamp(1.6rem,3vw,2.2rem)', color: '#eef2ff',
                }}>
                  {activeCategory.services.length} Services Available
                </h2>
              </div>
              <img
                src={activeCategory.image}
                alt={activeCategory.category}
                style={{
                  width: '120px', height: '80px', objectFit: 'cover',
                  borderRadius: '12px', border: `1px solid ${activeCategory.color}30`,
                  display: 'block',
                }}
              />
            </div>

            {/* Services Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))',
              gap: '20px',
            }}>
              {activeCategory.services.map((svc, i) => (
                <div
                  key={i}
                  style={{
                    background: 'rgba(20,31,51,0.9)',
                    border: '1px solid rgba(255,123,44,0.14)',
                    borderRadius: 'var(--radius)',
                    padding: '24px',
                    transition: 'all 0.3s ease',
                    cursor: 'default',
                    position: 'relative', overflow: 'hidden',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = activeCategory.color + '60'
                    e.currentTarget.style.transform = 'translateY(-4px)'
                    e.currentTarget.style.boxShadow = `0 12px 36px ${activeCategory.color}15`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,123,44,0.14)'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  {/* Number badge */}
                  <div style={{
                    position: 'absolute', top: '16px', right: '16px',
                    width: '28px', height: '28px', borderRadius: '50%',
                    background: `${activeCategory.color}15`,
                    border: `1px solid ${activeCategory.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.65rem', color: activeCategory.color, fontWeight: 700,
                  }}>
                    {String(i + 1).padStart(2, '0')}
                  </div>

                  <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{svc.icon}</div>
                  <h3 style={{
                    fontFamily: 'Rajdhani,sans-serif', fontWeight: 700,
                    fontSize: '1.05rem', color: '#eef2ff', marginBottom: '8px',
                  }}>
                    {svc.name}
                  </h3>
                  <p style={{ fontSize: '0.82rem', color: '#9aaac8', lineHeight: 1.6 }}>
                    {svc.desc}
                  </p>

                  {/* Bottom accent */}
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0,
                    height: '3px', width: '0',
                    background: `linear-gradient(90deg, ${activeCategory.color}, transparent)`,
                    transition: 'width 0.3s ease',
                  }} className="bottom-bar"/>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA Strip ── */}
      <section style={{
        background: 'linear-gradient(135deg, #0d1630, #162040)',
        padding: '60px 24px', textAlign: 'center',
        borderTop: '1px solid rgba(255,123,44,0.12)',
      }}>
        <h2 style={{
          fontFamily: 'Rajdhani,sans-serif', fontWeight: 700,
          fontSize: 'clamp(1.6rem,3vw,2.2rem)', color: '#eef2ff', marginBottom: '12px',
        }}>
          Don't see what you need?
        </h2>
        <p style={{ fontSize: '0.95rem', color: '#9aaac8', marginBottom: '28px' }}>
          Contact us — we handle many more services than listed here!
        </p>
        <button
          onClick={() => setCurrentPage('contact')}
          style={{
            background: 'linear-gradient(135deg,#ff7b2c,#00d4c8)',
            color: '#fff', fontFamily: 'Poppins,sans-serif', fontWeight: 600,
            fontSize: '0.92rem', padding: '14px 32px', borderRadius: '8px',
            border: 'none', cursor: 'pointer',
            boxShadow: '0 6px 24px rgba(255,123,44,0.3)',
          }}
        >
          Contact Us Now →
        </button>
      </section>

    </div>
  )
}
