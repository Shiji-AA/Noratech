import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'Home',     page: 'home' },
  { label: 'Services', page: 'services' },
  { label: 'About Us', page: 'about' },
  { label: 'Contact',  page: 'contact' },
]

export default function Navbar({ currentPage, setCurrentPage }) {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (page) => {
    setCurrentPage(page)
    setMenuOpen(false)
  }

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">

        {/* ── Logo ── */}
        <button className="nav-logo-wrap" onClick={() => handleNav('home')}>
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <defs>
              <linearGradient id="navLg" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ff7b2c"/>
                <stop offset="100%" stopColor="#e05c00"/>
              </linearGradient>
            </defs>
            <polygon
              points="22,2 40,12 40,32 22,42 4,32 4,12"
              fill="rgba(255,123,44,0.12)"
              stroke="url(#navLg)"
              strokeWidth="1.5"
            />
            <text x="9" y="30" fontFamily="Rajdhani,sans-serif" fontWeight="700"
              fontSize="19" fill="url(#navLg)" letterSpacing="-1">NT</text>
            <circle cx="4"  cy="12" r="2.2" fill="#ff7b2c"/>
            <circle cx="40" cy="12" r="2.2" fill="#ff7b2c"/>
            <circle cx="40" cy="32" r="2.2" fill="#00d4c8"/>
            <circle cx="4"  cy="32" r="2.2" fill="#00d4c8"/>
          </svg>

          <div>
            <div className="nav-brand-name">NORA<span>TECH</span></div>
            <div className="nav-brand-sub">Total IT Solutions</div>
          </div>
        </button>

        {/* ── Desktop Links ── */}
        <ul className="nav-links">
          {NAV_LINKS.map(link => (
            <li key={link.page}>
              <button
                className={currentPage === link.page ? 'active' : ''}
                onClick={() => handleNav(link.page)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* ── CTA ── */}
        <button className="nav-cta" onClick={() => handleNav('contact')}>
          📞 Get In Touch
        </button>

        {/* ── Hamburger ── */}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span style={{ transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }}/>
          <span style={{ opacity: menuOpen ? 0 : 1 }}/>
          <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }}/>
        </button>
      </div>

      {/* ── Mobile Dropdown ── */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <ul>
          {NAV_LINKS.map(link => (
            <li key={link.page}>
              <button
                className={currentPage === link.page ? 'active' : ''}
                onClick={() => handleNav(link.page)}
              >
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <button className="mobile-cta" onClick={() => handleNav('contact')}>
              📞 Get In Touch
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}
