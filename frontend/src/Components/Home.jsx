import { useEffect, useRef } from 'react'

const STATS = [
  { number: '5000+', label: 'Happy Customers' },
  { number: '50+',   label: 'Services Offered' },
  { number: '8+',    label: 'Years of Trust' },
  { number: '100%',  label: 'Satisfaction' },
]

const QUICK_SERVICES = [
  { icon: '🛂', title: 'E-Seva Services',   desc: 'Passport, Aadhaar, PF & more',        color: '#ff7b2c' },
  { icon: '💻', title: 'Device Repair',     desc: 'Laptops, Desktops & Mobiles',          color: '#00d4c8' },
  { icon: '📄', title: 'Print & Copy',      desc: 'Color printing & Photostat',           color: '#ff7b2c' },
  { icon: '💸', title: 'Money Transfer',    desc: 'Fast & secure transfers',              color: '#00d4c8' },
  { icon: '🛡️', title: 'Insurance',         desc: 'Motor vehicle & more',                 color: '#ff7b2c' },
  { icon: '🚗', title: 'Licence Renewal',   desc: 'Driving licence services',             color: '#00d4c8' },
]

const WHY_US = [
  { icon: '⚡', title: 'Fast Turnaround',  desc: 'Quick processing for all government and digital services.' },
  { icon: '🔒', title: 'Trusted & Secure', desc: 'Your data is handled with utmost care and confidentiality.' },
  { icon: '💡', title: 'Expert Team',      desc: 'Experienced professionals with deep technical knowledge.' },
  { icon: '📍', title: 'One-Stop Shop',    desc: 'All IT and government services under one roof.' },
]

const S = {
  section: { padding: '88px 24px' },
  inner:   { maxWidth: '1200px', margin: '0 auto' },
}

export default function Home({ setCurrentPage }) {
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(32px)'
    setTimeout(() => {
      el.style.transition = 'opacity 0.85s ease, transform 0.85s ease'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    }, 120)
  }, [])

  return (
    <div style={{ paddingTop: '72px' }}>

      {/* ══ HERO ══ */}
      <section style={{
        position: 'relative', minHeight: '92vh',
        display: 'flex', alignItems: 'center',
        background: 'linear-gradient(135deg, #0b1120 0%, #0f1a30 55%, #0b1120 100%)',
        overflow: 'hidden',
      }}>
        <div className="grid-bg" />

        {/* Glow orbs */}
        <div style={{
          position:'absolute', width:'520px', height:'520px', borderRadius:'50%',
          top:'-120px', right:'-80px',
          background:'radial-gradient(circle, rgba(255,123,44,0.09) 0%, transparent 65%)',
          pointerEvents:'none',
        }}/>
        <div style={{
          position:'absolute', width:'420px', height:'420px', borderRadius:'50%',
          bottom:'-80px', left:'-60px',
          background:'radial-gradient(circle, rgba(0,212,200,0.08) 0%, transparent 65%)',
          pointerEvents:'none',
        }}/>

        <div ref={heroRef} style={{
          ...S.inner, padding: '60px 24px',
          display:'grid', gridTemplateColumns:'1fr 1fr', gap:'60px',
          alignItems:'center', width:'100%',
        }}>
          {/* Left */}
          <div>
            <div style={{
              display:'inline-flex', alignItems:'center', gap:'9px',
              background:'rgba(255,123,44,0.1)',
              border:'1px solid rgba(255,123,44,0.35)',
              borderRadius:'50px', padding:'6px 18px', marginBottom:'26px',
            }}>
              <span style={{
                width:'8px', height:'8px', borderRadius:'50%',
                background:'#ff7b2c', display:'block',
                animation:'pulse-glow 2s infinite',
              }}/>
              <span style={{ fontSize:'0.7rem', color:'#ff7b2c', fontWeight:600, letterSpacing:'2px', textTransform:'uppercase' }}>
                South Kalamassery's #1 IT Hub
              </span>
            </div>

            <h1 style={{
              fontFamily:'Rajdhani,sans-serif', fontWeight:700,
              fontSize:'clamp(2.6rem,5vw,3.9rem)', lineHeight:1.08,
              color:'#eef2ff', marginBottom:'22px',
            }}>
              Your Trusted<br/>
              <span style={{ color:'#ff7b2c' }}>IT Partner</span> for<br/>
              Every Need
            </h1>

            <p style={{ fontSize:'0.97rem', color:'#9aaac8', lineHeight:1.82, marginBottom:'38px', maxWidth:'480px' }}>
              From government e-services to laptop repairs, money transfers to
              insurance — Noratech delivers fast, reliable and affordable solutions
              all under one roof.
            </p>

            <div style={{ display:'flex', gap:'14px', flexWrap:'wrap', marginBottom:'40px' }}>
              <button className="btn-primary" onClick={() => setCurrentPage('services')}>
                Explore Services →
              </button>
              <button className="btn-secondary" onClick={() => setCurrentPage('contact')}>
                Contact Us
              </button>
            </div>

            {/* Phone pill */}
            <div style={{ display:'flex', alignItems:'center', gap:'13px' }}>
              <div style={{
                width:'46px', height:'46px', borderRadius:'50%', flexShrink:0,
                background:'rgba(255,123,44,0.12)',
                border:'1px solid rgba(255,123,44,0.3)',
                display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.2rem',
              }}>📞</div>
              <div>
                <div style={{ fontSize:'0.68rem', color:'#5a6a8a', letterSpacing:'1.2px', textTransform:'uppercase', fontWeight:500 }}>
                  Call Us Now
                </div>
                <a href="tel:8594096930" style={{
                  fontSize:'1.15rem', fontFamily:'Rajdhani,sans-serif',
                  fontWeight:700, color:'#ff7b2c', letterSpacing:'1px', textDecoration:'none',
                }}>
                  +91 8594096930
                </a>
              </div>
            </div>
          </div>

          {/* Right – image */}
          <div style={{ position:'relative', animation:'float 4s ease-in-out infinite' }}>
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&q=80"
              alt="IT Services"
              style={{
                width:'100%', borderRadius:'20px',
                border:'1px solid rgba(255,123,44,0.2)',
                boxShadow:'0 24px 64px rgba(0,0,0,0.55), 0 0 40px rgba(255,123,44,0.08)',
              }}
            />
            {/* Bottom badge */}
            <div style={{
              position:'absolute', bottom:'-18px', left:'24px',
              background:'#0d1526', border:'1px solid rgba(255,123,44,0.25)',
              borderRadius:'12px', padding:'12px 20px',
              display:'flex', alignItems:'center', gap:'10px',
              boxShadow:'0 8px 32px rgba(0,0,0,0.45)',
            }}>
              <span style={{ fontSize:'1.6rem' }}>⚡</span>
              <div>
                <div style={{ fontSize:'0.65rem', color:'#5a6a8a', textTransform:'uppercase', letterSpacing:'1px' }}>Speed</div>
                <div style={{ fontSize:'0.9rem', fontFamily:'Rajdhani,sans-serif', fontWeight:700, color:'#eef2ff' }}>Same-Day Service</div>
              </div>
            </div>
            {/* Top badge */}
            <div style={{
              position:'absolute', top:'-14px', right:'20px',
              background:'linear-gradient(135deg,#ff7b2c,#e05c00)',
              borderRadius:'8px', padding:'8px 16px',
              fontFamily:'Rajdhani,sans-serif', fontWeight:700, fontSize:'0.88rem',
              color:'#fff', boxShadow:'0 4px 16px rgba(255,123,44,0.45)',
            }}>
              🏆 Trusted Since 2016
            </div>
          </div>
        </div>

        <style>{`@media(max-width:768px){.hero-cols{grid-template-columns:1fr !important} .hero-img{display:none!important}}`}</style>
      </section>

      {/* ══ STATS ══ */}
      <section style={{
        background:'linear-gradient(90deg,#101829,#141f33)',
        borderTop:'1px solid rgba(255,123,44,0.14)',
        borderBottom:'1px solid rgba(255,123,44,0.14)',
        padding:'38px 24px',
      }}>
        <div style={{
          ...S.inner,
          display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',
          gap:'28px', textAlign:'center',
        }}>
          {STATS.map((s,i) => (
            <div key={i}>
              <div style={{
                fontFamily:'Rajdhani,sans-serif', fontWeight:700,
                fontSize:'2.5rem', lineHeight:1,
                color: i % 2 === 0 ? '#ff7b2c' : '#00d4c8',
              }}>{s.number}</div>
              <div style={{ fontSize:'0.78rem', color:'#9aaac8', marginTop:'5px', letterSpacing:'0.4px' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ QUICK SERVICES ══ */}
      <section style={{ ...S.section, background:'var(--bg-primary)' }}>
        <div style={S.inner}>
          <div style={{ textAlign:'center', marginBottom:'56px' }}>
            <span className="section-tag">What We Do</span>
            <h2 className="section-title">Services at a <span>Glance</span></h2>
            <p className="section-subtitle" style={{ margin:'0 auto' }}>
              A comprehensive range of IT and government digital services to
              serve every need of our community.
            </p>
          </div>

          <div style={{
            display:'grid',
            gridTemplateColumns:'repeat(auto-fit,minmax(210px,1fr))',
            gap:'20px',
          }}>
            {QUICK_SERVICES.map((svc,i) => (
              <div
                key={i}
                className="card"
                onClick={() => setCurrentPage('services')}
                style={{ cursor:'pointer', position:'relative', overflow:'hidden' }}
              >
                {/* top coloured bar */}
                <div style={{
                  position:'absolute', top:0, left:0, right:0, height:'3px',
                  background:`linear-gradient(90deg,${svc.color},transparent)`,
                }}/>
                <div style={{ fontSize:'2.2rem', marginBottom:'14px' }}>{svc.icon}</div>
                <h3 style={{
                  fontFamily:'Rajdhani,sans-serif', fontWeight:700,
                  fontSize:'1.08rem', color:'#eef2ff', marginBottom:'6px',
                }}>
                  {svc.title}
                </h3>
                <p style={{ fontSize:'0.8rem', color:'#9aaac8' }}>{svc.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign:'center', marginTop:'44px' }}>
            <button className="btn-primary" onClick={() => setCurrentPage('services')}>
              View All Services →
            </button>
          </div>
        </div>
      </section>

      {/* ══ WHY CHOOSE US ══ */}
      <section style={{
        ...S.section,
        background:'linear-gradient(180deg,#101829,#0b1120)',
        position:'relative', overflow:'hidden',
      }}>
        <div className="grid-bg"/>
        <div style={S.inner}>
          <div style={{
            display:'grid', gridTemplateColumns:'1fr 1fr',
            gap:'64px', alignItems:'center',
          }}>
            <div>
              <span className="section-tag">Why Noratech</span>
              <h2 className="section-title">
                The Best Choice for<br/><span>All Your IT Needs</span>
              </h2>
              <p style={{ fontSize:'0.94rem', color:'#9aaac8', lineHeight:1.82, marginBottom:'32px' }}>
                Located at Old NH Road, South Kalamassery, Noratech has been
                the go-to IT solutions hub for individuals and businesses since 2016.
              </p>
              <div style={{ display:'flex', flexDirection:'column', gap:'14px' }}>
                {WHY_US.map((item,i) => (
                  <div key={i} style={{
                    display:'flex', gap:'16px', alignItems:'flex-start',
                    background:'rgba(20,31,51,0.7)',
                    borderRadius:'10px', padding:'16px 20px',
                    border:'1px solid rgba(255,123,44,0.12)',
                    transition:'border-color 0.25s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.borderColor='rgba(255,123,44,0.35)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor='rgba(255,123,44,0.12)'}
                  >
                    <span style={{ fontSize:'1.5rem', flexShrink:0 }}>{item.icon}</span>
                    <div>
                      <div style={{ fontFamily:'Rajdhani,sans-serif', fontWeight:700, color:'#eef2ff', marginBottom:'3px' }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize:'0.8rem', color:'#9aaac8' }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ position:'relative' }}>
              <img
                src="https://images.unsplash.com/photo-1600267204091-5c1ab8b10c02?w=700&q=80"
                alt="Our Shop"
                style={{
                  width:'100%', borderRadius:'20px',
                  border:'1px solid rgba(255,123,44,0.15)',
                  boxShadow:'0 24px 64px rgba(0,0,0,0.5)',
                }}
              />
              <div style={{
                position:'absolute', top:'20px', left:'-18px',
                background:'#0d1526', borderRadius:'12px', padding:'14px 20px',
                border:'1px solid rgba(0,212,200,0.25)',
                boxShadow:'0 8px 32px rgba(0,0,0,0.45)',
              }}>
                <div style={{ fontSize:'0.62rem', color:'#5a6a8a', letterSpacing:'1.5px', textTransform:'uppercase' }}>Location</div>
                <div style={{ fontSize:'0.9rem', fontFamily:'Rajdhani,sans-serif', fontWeight:700, color:'#eef2ff', marginTop:'2px' }}>
                  📍 South Kalamassery
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ══ */}
      <section style={{
        background:'linear-gradient(135deg, #ff7b2c 0%, #e05c00 50%, #c94a00 100%)',
        padding:'68px 24px', textAlign:'center',
        position:'relative', overflow:'hidden',
      }}>
        <div style={{
          position:'absolute', inset:0,
          backgroundImage:'linear-gradient(rgba(255,255,255,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.06) 1px,transparent 1px)',
          backgroundSize:'44px 44px',
        }}/>
        <div style={{ position:'relative', zIndex:1 }}>
          <h2 style={{
            fontFamily:'Rajdhani,sans-serif', fontWeight:700,
            fontSize:'clamp(1.9rem,4vw,2.7rem)', color:'#fff', marginBottom:'14px',
          }}>
            Ready to Get Started?
          </h2>
          <p style={{ fontSize:'1rem', color:'rgba(255,255,255,0.88)', marginBottom:'34px' }}>
            Walk in or call us now. Noratech is here to help!
          </p>
          <div style={{ display:'flex', gap:'14px', justifyContent:'center', flexWrap:'wrap' }}>
            <a href="tel:8594096930" style={{
              background:'#fff', color:'#e05c00', padding:'13px 28px', borderRadius:'8px',
              fontFamily:'Poppins,sans-serif', fontWeight:700, fontSize:'0.95rem',
              textDecoration:'none', display:'inline-block',
              boxShadow:'0 4px 20px rgba(0,0,0,0.2)', transition:'transform 0.2s',
            }}
              onMouseEnter={e=>e.currentTarget.style.transform='translateY(-2px)'}
              onMouseLeave={e=>e.currentTarget.style.transform='translateY(0)'}
            >
              📞 Call: 8594096930
            </a>
            <a href="mailto:jereezkc@gmail.com" style={{
              background:'transparent', color:'#fff', padding:'13px 28px',
              borderRadius:'8px', border:'2px solid rgba(255,255,255,0.75)',
              fontFamily:'Poppins,sans-serif', fontWeight:600, fontSize:'0.95rem',
              textDecoration:'none', display:'inline-block', transition:'all 0.2s',
            }}>
              ✉️ Email Us
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}
