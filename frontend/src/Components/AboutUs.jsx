const TEAM_VALUES = [
  { icon: '🎯', title: 'Customer First',     desc: 'Every service is delivered with the customer s satisfaction as top priority.' },
  { icon: '⚡', title: 'Speed & Efficiency', desc: 'We minimize your waiting time with streamlined processes.' },
  { icon: '🔒', title: 'Data Privacy',       desc: 'Your documents and data are handled with strict confidentiality.' },
  { icon: '💡', title: 'Innovation',         desc: 'We continuously adopt the latest technology to serve you better.' },
  { icon: '🤝', title: 'Integrity',          desc: 'Transparent pricing and honest advice, every single time.' },
  { icon: '🌟', title: 'Community Trust',    desc: 'Proudly serving South Kalamassery and surrounding areas since 2016.' },
]

const MILESTONES = [
  { year: '2016', event: 'Noratech founded by Jereez KC in South Kalamassery.' },
  { year: '2018', event: 'Expanded to offer full e-seva services including Passport and Aadhaar.' },
  { year: '2020', event: 'Added laptop & desktop repair services with skilled technicians.' },
  { year: '2022', event: 'Launched second-hand device sales and insurance services.' },
  { year: '2024', event: 'Served 5000+ customers. Became the #1 IT hub of South Kalamassery.' },
  { year: '2025+', event: 'Continuing to expand and innovate for our growing community.' },
]

export default function AboutUs({ setCurrentPage }) {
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
          <span className="section-tag">Who We Are</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem,5vw,3rem)' }}>
            About <span>Noratech</span>
          </h1>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Your trusted IT partner at South Kalamassery — built on trust, powered by expertise.
          </p>
        </div>
      </section>

      {/* ── Our Story ── */}
      <section style={{ padding: '90px 24px', background: '#0b1120' }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto',
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '70px', alignItems: 'center',
        }}>
          <div>
            <span className="section-tag">Our Story</span>
            <h2 className="section-title">From a Small Shop to <span>South Kalamassery's IT Hub</span></h2>
            <p style={{ fontSize: '0.95rem', color: '#9aaac8', lineHeight: 1.85, marginBottom: '20px' }}>
              Noratech was born from a simple vision — to bring all essential IT and government
              digital services closer to the people of South Kalamassery. What started as a small
              setup in 2016 has grown into a full-fledged IT solutions center serving thousands
              of satisfied customers.
            </p>
            <p style={{ fontSize: '0.95rem', color: '#9aaac8', lineHeight: 1.85, marginBottom: '32px' }}>
              Today, Noratech is a one-stop destination for e-seva services, financial assistance,
              printing, laptop & desktop repairs, insurance, and second-hand device sales — all
              under one roof at Old NH Road.
            </p>
            <div style={{ display: 'flex', gap: '28px' }}>
              {[['5000+','Customers Served'],['50+','Services'],['8+','Years Experience']].map(([num, label]) => (
                <div key={label} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily:'Rajdhani,sans-serif', fontWeight:700, fontSize:'2rem', color:'#ff7b2c' }}>{num}</div>
                  <div style={{ fontSize:'0.72rem', color:'#9aaac8', textTransform:'uppercase', letterSpacing:'1px' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80"
              alt="Noratech Office"
              style={{
                width:'100%', borderRadius:'20px',
                border:'1px solid rgba(255,123,44,0.15)',
                boxShadow:'0 20px 60px rgba(0,0,0,0.5)',
              }}
            />
          </div>
        </div>
      </section>

      {/* ── Owner Profile ── */}
      <section style={{
        padding: '80px 24px',
        background: 'linear-gradient(135deg, #0d1630, #111b38)',
        borderTop: '1px solid rgba(255,123,44,0.1)',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span className="section-tag">Leadership</span>
            <h2 className="section-title">Meet the <span>Founder</span></h2>
          </div>

          <div style={{
            maxWidth: '700px', margin: '0 auto',
            background: 'rgba(20,31,51,0.9)',
            border: '1px solid rgba(255,123,44,0.2)',
            borderRadius: '20px', padding: '48px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            position: 'relative', overflow: 'hidden',
          }}>
            {/* Glow bg */}
            <div style={{
              position:'absolute', width:'300px', height:'300px', borderRadius:'50%',
              top:'-100px', right:'-80px',
              background:'radial-gradient(circle, rgba(255,123,44,0.06) 0%, transparent 70%)',
              pointerEvents:'none',
            }}/>

            <div style={{ display: 'flex', gap: '36px', alignItems: 'flex-start', position:'relative' }}>
              {/* Avatar */}
              <div style={{
                width: '100px', height: '100px', borderRadius: '50%', flexShrink: 0,
                background: 'linear-gradient(135deg, #ff7b2c, #00d4c8)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '2.4rem',
                boxShadow: '0 8px 32px rgba(255,123,44,0.35)',
                border: '3px solid rgba(255,123,44,0.3)',
              }}>
                👨‍💼
              </div>

              <div>
                <div style={{ fontSize: '0.7rem', color: '#ff7b2c', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 600, marginBottom: '6px' }}>
                  Founder & Owner
                </div>
                <h3 style={{
                  fontFamily: 'Rajdhani,sans-serif', fontWeight: 700,
                  fontSize: '1.8rem', color: '#eef2ff', marginBottom: '4px',
                }}>
                  Jereez KC
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#9aaac8', lineHeight: 1.7, marginBottom: '24px', maxWidth: '420px' }}>
                  An experienced IT professional with a passion for making technology accessible to everyone.
                  Jereez founded Noratech with the mission to bring reliable, affordable tech services to
                  the heart of Kalamassery.
                </p>

                {/* Contact Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { icon: '📞', label: 'Mobile', value: '+91 8594096930', href: 'tel:8594096930' },
                    { icon: '✉️', label: 'Email', value: 'jereezkc@gmail.com', href: 'mailto:jereezkc@gmail.com' },
                    { icon: '📍', label: 'Address', value: 'Noratech Total IT Solutions, South Kalamassery, Old NH Road', href: null },
                  ].map((c) => (
                    <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{
                        width: '36px', height: '36px', borderRadius: '8px',
                        background: 'rgba(255,123,44,0.1)', border: '1px solid rgba(255,123,44,0.2)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1rem', flexShrink: 0,
                      }}>{c.icon}</span>
                      <div>
                        <div style={{ fontSize: '0.65rem', color: '#5a6a8a', textTransform: 'uppercase', letterSpacing: '1px' }}>{c.label}</div>
                        {c.href ? (
                          <a href={c.href} style={{ fontSize: '0.88rem', color: '#ff7b2c', fontWeight: 500, textDecoration: 'none' }}>
                            {c.value}
                          </a>
                        ) : (
                          <div style={{ fontSize: '0.85rem', color: '#c0ccdd' }}>{c.value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section style={{ padding: '80px 24px', background: '#0b1120' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <span className="section-tag">What Drives Us</span>
            <h2 className="section-title">Our Core <span>Values</span></h2>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px,1fr))',
            gap: '20px',
          }}>
            {TEAM_VALUES.map((v, i) => (
              <div key={i} style={{
                background: 'rgba(20,31,51,0.9)',
                border: '1px solid rgba(255,123,44,0.14)',
                borderRadius: 'var(--radius)',
                padding: '28px 24px',
                transition: 'all 0.3s',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,123,44,0.35)'
                  e.currentTarget.style.transform = 'translateY(-4px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,123,44,0.14)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '14px' }}>{v.icon}</div>
                <h3 style={{ fontFamily:'Rajdhani,sans-serif', fontWeight:700, fontSize:'1.1rem', color:'#eef2ff', marginBottom:'8px' }}>{v.title}</h3>
                <p style={{ fontSize:'0.82rem', color:'#9aaac8', lineHeight:1.65 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section style={{
        padding: '80px 24px',
        background: 'linear-gradient(180deg,#0d1630,#080d1a)',
        borderTop: '1px solid rgba(255,123,44,0.1)',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <span className="section-tag">Our Journey</span>
            <h2 className="section-title">Milestones & <span>Growth</span></h2>
          </div>
          <div style={{ position: 'relative' }}>
            {/* Vertical line */}
            <div style={{
              position: 'absolute', left: '80px', top: 0, bottom: 0,
              width: '2px', background: 'linear-gradient(180deg, #ff7b2c, transparent)',
            }}/>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {MILESTONES.map((m, i) => (
                <div key={i} style={{ display: 'flex', gap: '28px', alignItems: 'flex-start' }}>
                  {/* Year */}
                  <div style={{
                    width: '72px', flexShrink: 0, textAlign: 'right',
                    fontFamily: 'Rajdhani,sans-serif', fontWeight: 700,
                    fontSize: '1rem', color: '#ff7b2c', paddingTop: '2px',
                  }}>{m.year}</div>
                  {/* Dot */}
                  <div style={{
                    width: '14px', height: '14px', borderRadius: '50%',
                    background: '#ff7b2c', flexShrink: 0, marginTop: '4px',
                    boxShadow: '0 0 12px rgba(255,123,44,0.6)',
                    border: '2px solid rgba(255,123,44,0.3)',
                  }}/>
                  {/* Event */}
                  <div style={{
                    background: 'rgba(20,31,51,0.9)', border: '1px solid rgba(255,123,44,0.14)',
                    borderRadius: '10px', padding: '16px 20px', flex: 1,
                    fontSize: '0.88rem', color: '#c0ccdd', lineHeight: 1.6,
                  }}>
                    {m.event}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        background: 'linear-gradient(135deg,#ff7b2c,#00d4c8)',
        padding:'60px 24px', textAlign:'center',
      }}>
        <h2 style={{ fontFamily:'Rajdhani,sans-serif', fontWeight:700, fontSize:'clamp(1.8rem,4vw,2.4rem)', color:'#fff', marginBottom:'12px' }}>
          Ready to Experience Noratech?
        </h2>
        <p style={{ fontSize:'0.95rem', color:'rgba(255,255,255,0.85)', marginBottom:'28px' }}>
          Visit us at South Kalamassery or get in touch today.
        </p>
        <button
          onClick={() => setCurrentPage('contact')}
          style={{
            background:'#fff', color:'#00d4c8',
            fontFamily:'Poppins,sans-serif', fontWeight:700,
            fontSize:'0.92rem', padding:'13px 30px', borderRadius:'8px',
            border:'none', cursor:'pointer',
          }}
        >
          Contact Us →
        </button>
      </section>

    </div>
  )
}
